#!/usr/bin/env python3
"""
LDM Móveis Backend API Testing Script
Tests all endpoints as specified in the review request
"""

import requests
import json
import sys
from typing import Dict, Any, Optional

# Backend URL from frontend .env
BACKEND_URL = "https://moveis-ldm.preview.emergentagent.com/api"

# Admin credentials from review request
ADMIN_EMAIL = "admin@ldmmoveis.com"
ADMIN_PASSWORD = "admin123"

class APITester:
    def __init__(self):
        self.session = requests.Session()
        self.token = None
        self.test_results = []
        self.created_lead_id = None
        self.created_product_id = None
        
    def log_test(self, test_name: str, success: bool, details: str, response_data: Any = None):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {details}")
        self.test_results.append({
            'test': test_name,
            'success': success,
            'details': details,
            'response_data': response_data
        })
        
    def make_request(self, method: str, endpoint: str, **kwargs) -> requests.Response:
        """Make HTTP request with proper error handling"""
        url = f"{BACKEND_URL}{endpoint}"
        try:
            response = self.session.request(method, url, **kwargs)
            return response
        except Exception as e:
            print(f"Request failed: {e}")
            raise
            
    def test_1_welcome_message(self):
        """Test 1: GET /api/ - should return welcome message"""
        try:
            response = self.make_request('GET', '/')
            if response.status_code == 200:
                data = response.json()
                if 'message' in data and 'LDM Móveis' in data['message']:
                    self.log_test("Welcome Message", True, f"Status: {response.status_code}, Message: {data['message']}")
                else:
                    self.log_test("Welcome Message", False, f"Status: {response.status_code}, Unexpected response: {data}")
            else:
                self.log_test("Welcome Message", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Welcome Message", False, f"Exception: {str(e)}")
            
    def test_2_categories(self):
        """Test 2: GET /api/categories - should return list of 9 categories with count field"""
        try:
            response = self.make_request('GET', '/categories')
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) == 9:
                    all_have_count = all('count' in cat and isinstance(cat['count'], int) for cat in data)
                    total_products = sum(cat['count'] for cat in data)
                    if all_have_count and total_products > 0:
                        self.log_test("Categories", True, f"Status: {response.status_code}, Categories: {len(data)}, Total products: {total_products}")
                    else:
                        self.log_test("Categories", False, f"Status: {response.status_code}, Missing count fields or zero products. Data: {data}")
                else:
                    self.log_test("Categories", False, f"Status: {response.status_code}, Expected 9 categories, got: {len(data) if isinstance(data, list) else 'not a list'}")
            else:
                self.log_test("Categories", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Categories", False, f"Exception: {str(e)}")
            
    def test_3_products_basic(self):
        """Test 3: GET /api/products?limit=5 - should return items, total, page, limit, pages"""
        try:
            response = self.make_request('GET', '/products', params={'limit': 5})
            if response.status_code == 200:
                data = response.json()
                required_fields = ['items', 'total', 'page', 'limit', 'pages']
                if all(field in data for field in required_fields):
                    items = data['items']
                    if isinstance(items, list) and len(items) <= 5 and data['total'] > 0:
                        # Store a product slug for later testing
                        if items:
                            self.test_product_slug = items[0].get('slug')
                        self.log_test("Products Basic", True, f"Status: {response.status_code}, Items: {len(items)}, Total: {data['total']}")
                    else:
                        self.log_test("Products Basic", False, f"Status: {response.status_code}, Invalid items or total. Data: {data}")
                else:
                    missing = [f for f in required_fields if f not in data]
                    self.log_test("Products Basic", False, f"Status: {response.status_code}, Missing fields: {missing}")
            else:
                self.log_test("Products Basic", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Products Basic", False, f"Exception: {str(e)}")
            
    def test_4_products_category_filter(self):
        """Test 4: GET /api/products?category=cadeiras-corporativas&limit=3 - should filter by category"""
        try:
            response = self.make_request('GET', '/products', params={'category': 'cadeiras-corporativas', 'limit': 3})
            if response.status_code == 200:
                data = response.json()
                items = data.get('items', [])
                if isinstance(items, list):
                    # Check if all items have the correct category
                    correct_category = all(item.get('category') == 'cadeiras-corporativas' for item in items)
                    if correct_category:
                        self.log_test("Products Category Filter", True, f"Status: {response.status_code}, Filtered items: {len(items)}")
                    else:
                        self.log_test("Products Category Filter", False, f"Status: {response.status_code}, Items don't match category filter")
                else:
                    self.log_test("Products Category Filter", False, f"Status: {response.status_code}, Invalid response format")
            else:
                self.log_test("Products Category Filter", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Products Category Filter", False, f"Exception: {str(e)}")
            
    def test_5_products_featured(self):
        """Test 5: GET /api/products?featured=true&limit=10 - should return only featured products"""
        try:
            response = self.make_request('GET', '/products', params={'featured': 'true', 'limit': 10})
            if response.status_code == 200:
                data = response.json()
                items = data.get('items', [])
                if isinstance(items, list):
                    # Check if all items are featured
                    all_featured = all(item.get('featured') == True for item in items)
                    if all_featured:
                        self.log_test("Products Featured", True, f"Status: {response.status_code}, Featured items: {len(items)}")
                    else:
                        self.log_test("Products Featured", False, f"Status: {response.status_code}, Not all items are featured")
                else:
                    self.log_test("Products Featured", False, f"Status: {response.status_code}, Invalid response format")
            else:
                self.log_test("Products Featured", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Products Featured", False, f"Exception: {str(e)}")
            
    def test_6_products_search(self):
        """Test 6: GET /api/products?q=cadeira&limit=5 - search by name"""
        try:
            response = self.make_request('GET', '/products', params={'q': 'cadeira', 'limit': 5})
            if response.status_code == 200:
                data = response.json()
                items = data.get('items', [])
                if isinstance(items, list):
                    # Check if search results contain the search term
                    contains_search_term = all('cadeira' in item.get('name', '').lower() for item in items) if items else True
                    if contains_search_term:
                        self.log_test("Products Search", True, f"Status: {response.status_code}, Search results: {len(items)}")
                    else:
                        self.log_test("Products Search", False, f"Status: {response.status_code}, Search results don't contain search term")
                else:
                    self.log_test("Products Search", False, f"Status: {response.status_code}, Invalid response format")
            else:
                self.log_test("Products Search", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Products Search", False, f"Exception: {str(e)}")
            
    def test_7_product_by_slug(self):
        """Test 7: GET /api/products/{slug} - fetch product by slug and test 404"""
        try:
            # First get a valid slug
            response = self.make_request('GET', '/products', params={'limit': 1})
            if response.status_code == 200:
                data = response.json()
                items = data.get('items', [])
                if items:
                    slug = items[0].get('slug')
                    if slug:
                        # Test valid slug
                        product_response = self.make_request('GET', f'/products/{slug}')
                        if product_response.status_code == 200:
                            product_data = product_response.json()
                            if 'id' in product_data and 'name' in product_data:
                                self.log_test("Product by Slug (Valid)", True, f"Status: {product_response.status_code}, Product: {product_data.get('name')}")
                                
                                # Test 404 with fake slug
                                fake_response = self.make_request('GET', '/products/fake-slug-that-does-not-exist')
                                if fake_response.status_code == 404:
                                    self.log_test("Product by Slug (404)", True, f"Status: {fake_response.status_code}, Correctly returned 404")
                                else:
                                    self.log_test("Product by Slug (404)", False, f"Status: {fake_response.status_code}, Expected 404")
                            else:
                                self.log_test("Product by Slug (Valid)", False, f"Status: {product_response.status_code}, Invalid product data")
                        else:
                            self.log_test("Product by Slug (Valid)", False, f"Status: {product_response.status_code}, Response: {product_response.text}")
                    else:
                        self.log_test("Product by Slug", False, "No slug found in product data")
                else:
                    self.log_test("Product by Slug", False, "No products found to test slug")
            else:
                self.log_test("Product by Slug", False, f"Failed to get products: {response.status_code}")
        except Exception as e:
            self.log_test("Product by Slug", False, f"Exception: {str(e)}")
            
    def test_8_create_lead(self):
        """Test 8: POST /api/leads - create lead"""
        try:
            lead_data = {
                "name": "João Silva",
                "email": "joao.silva@email.com",
                "phone": "(11) 99999-9999",
                "message": "Interessado em móveis para escritório",
                "source": "test"
            }
            response = self.make_request('POST', '/leads', json=lead_data)
            if response.status_code == 200:
                data = response.json()
                if 'id' in data and data.get('name') == lead_data['name']:
                    self.created_lead_id = data['id']
                    self.log_test("Create Lead", True, f"Status: {response.status_code}, Lead ID: {data['id']}")
                else:
                    self.log_test("Create Lead", False, f"Status: {response.status_code}, Invalid response data: {data}")
            else:
                self.log_test("Create Lead", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Create Lead", False, f"Exception: {str(e)}")
            
    def test_9_auth_wrong_credentials(self):
        """Test 9: POST /api/auth/login with wrong credentials - should return 401"""
        try:
            login_data = {
                "email": "wrong@email.com",
                "password": "wrongpassword"
            }
            response = self.make_request('POST', '/auth/login', json=login_data)
            if response.status_code == 401:
                self.log_test("Auth Wrong Credentials", True, f"Status: {response.status_code}, Correctly rejected wrong credentials")
            else:
                self.log_test("Auth Wrong Credentials", False, f"Status: {response.status_code}, Expected 401, Response: {response.text}")
        except Exception as e:
            self.log_test("Auth Wrong Credentials", False, f"Exception: {str(e)}")
            
    def test_10_auth_correct_credentials(self):
        """Test 10: POST /api/auth/login with correct credentials - should return access_token"""
        try:
            login_data = {
                "email": ADMIN_EMAIL,
                "password": ADMIN_PASSWORD
            }
            response = self.make_request('POST', '/auth/login', json=login_data)
            if response.status_code == 200:
                data = response.json()
                if 'access_token' in data and 'email' in data:
                    self.token = data['access_token']
                    self.session.headers.update({'Authorization': f'Bearer {self.token}'})
                    self.log_test("Auth Correct Credentials", True, f"Status: {response.status_code}, Token received")
                else:
                    self.log_test("Auth Correct Credentials", False, f"Status: {response.status_code}, Missing token or email in response")
            else:
                self.log_test("Auth Correct Credentials", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Auth Correct Credentials", False, f"Exception: {str(e)}")
            
    def test_11_auth_me(self):
        """Test 11: GET /api/auth/me with Bearer token - should return email and role"""
        try:
            if not self.token:
                self.log_test("Auth Me", False, "No token available from previous test")
                return
                
            response = self.make_request('GET', '/auth/me')
            if response.status_code == 200:
                data = response.json()
                if 'email' in data and 'role' in data:
                    self.log_test("Auth Me", True, f"Status: {response.status_code}, Email: {data['email']}, Role: {data['role']}")
                else:
                    self.log_test("Auth Me", False, f"Status: {response.status_code}, Missing email or role in response")
            else:
                self.log_test("Auth Me", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Auth Me", False, f"Exception: {str(e)}")
            
    def test_12_admin_stats(self):
        """Test 12: GET /api/admin/stats with token - total_products should be ~1476"""
        try:
            if not self.token:
                self.log_test("Admin Stats", False, "No token available")
                return
                
            response = self.make_request('GET', '/admin/stats')
            if response.status_code == 200:
                data = response.json()
                if 'total_products' in data:
                    total_products = data['total_products']
                    if total_products > 1000:  # Should be around 1476
                        self.log_test("Admin Stats", True, f"Status: {response.status_code}, Total products: {total_products}")
                    else:
                        self.log_test("Admin Stats", False, f"Status: {response.status_code}, Total products too low: {total_products}")
                else:
                    self.log_test("Admin Stats", False, f"Status: {response.status_code}, Missing total_products in response")
            else:
                self.log_test("Admin Stats", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Admin Stats", False, f"Exception: {str(e)}")
            
    def test_13_admin_leads(self):
        """Test 13: GET /api/admin/leads with token - should include the lead created in step 8"""
        try:
            if not self.token:
                self.log_test("Admin Leads", False, "No token available")
                return
                
            response = self.make_request('GET', '/admin/leads')
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    # Check if our created lead is in the list
                    if self.created_lead_id:
                        lead_found = any(lead.get('id') == self.created_lead_id for lead in data)
                        if lead_found:
                            self.log_test("Admin Leads", True, f"Status: {response.status_code}, Leads count: {len(data)}, Created lead found")
                        else:
                            self.log_test("Admin Leads", False, f"Status: {response.status_code}, Created lead not found in list")
                    else:
                        self.log_test("Admin Leads", True, f"Status: {response.status_code}, Leads count: {len(data)} (no lead ID to verify)")
                else:
                    self.log_test("Admin Leads", False, f"Status: {response.status_code}, Response is not a list")
            else:
                self.log_test("Admin Leads", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Admin Leads", False, f"Exception: {str(e)}")
            
    def test_14_update_lead(self):
        """Test 14: PATCH /api/admin/leads/{id} with token - update lead status"""
        try:
            if not self.token:
                self.log_test("Update Lead", False, "No token available")
                return
                
            if not self.created_lead_id:
                self.log_test("Update Lead", False, "No lead ID available from previous test")
                return
                
            update_data = {"status": "contacted"}
            response = self.make_request('PATCH', f'/admin/leads/{self.created_lead_id}', json=update_data)
            if response.status_code == 200:
                data = response.json()
                if data.get('status') == 'contacted':
                    self.log_test("Update Lead", True, f"Status: {response.status_code}, Lead status updated to: {data['status']}")
                else:
                    self.log_test("Update Lead", False, f"Status: {response.status_code}, Status not updated correctly")
            else:
                self.log_test("Update Lead", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Update Lead", False, f"Exception: {str(e)}")
            
    def test_15_create_product(self):
        """Test 15: POST /api/admin/products with token - create new product"""
        try:
            if not self.token:
                self.log_test("Create Product", False, "No token available")
                return
                
            product_data = {
                "name": "Mesa de Teste API",
                "image": "https://example.com/mesa-teste.jpg",
                "category": "escritorio",
                "description": "Mesa criada via teste de API",
                "stock": 10
            }
            response = self.make_request('POST', '/admin/products', json=product_data)
            if response.status_code == 200:
                data = response.json()
                if 'id' in data and 'slug' in data and data.get('name') == product_data['name']:
                    self.created_product_id = data['id']
                    self.log_test("Create Product", True, f"Status: {response.status_code}, Product ID: {data['id']}, Slug: {data['slug']}")
                else:
                    self.log_test("Create Product", False, f"Status: {response.status_code}, Invalid response data")
            else:
                self.log_test("Create Product", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Create Product", False, f"Exception: {str(e)}")
            
    def test_16_update_product(self):
        """Test 16: PATCH /api/admin/products/{id} with token - update product"""
        try:
            if not self.token:
                self.log_test("Update Product", False, "No token available")
                return
                
            if not self.created_product_id:
                self.log_test("Update Product", False, "No product ID available from previous test")
                return
                
            update_data = {"featured": True}
            response = self.make_request('PATCH', f'/admin/products/{self.created_product_id}', json=update_data)
            if response.status_code == 200:
                data = response.json()
                if data.get('featured') == True:
                    self.log_test("Update Product", True, f"Status: {response.status_code}, Product featured status updated")
                else:
                    self.log_test("Update Product", False, f"Status: {response.status_code}, Featured status not updated correctly")
            else:
                self.log_test("Update Product", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Update Product", False, f"Exception: {str(e)}")
            
    def test_17_delete_product(self):
        """Test 17: DELETE /api/admin/products/{id} with token - delete product"""
        try:
            if not self.token:
                self.log_test("Delete Product", False, "No token available")
                return
                
            if not self.created_product_id:
                self.log_test("Delete Product", False, "No product ID available from previous test")
                return
                
            response = self.make_request('DELETE', f'/admin/products/{self.created_product_id}')
            if response.status_code == 200:
                data = response.json()
                if data.get('deleted', 0) > 0:
                    self.log_test("Delete Product", True, f"Status: {response.status_code}, Product deleted successfully")
                else:
                    self.log_test("Delete Product", False, f"Status: {response.status_code}, Product not deleted")
            else:
                self.log_test("Delete Product", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Delete Product", False, f"Exception: {str(e)}")
            
    def test_18_admin_leads_no_token(self):
        """Test 18: GET /api/admin/leads without token - should return 401"""
        try:
            # Remove authorization header temporarily
            headers = self.session.headers.copy()
            if 'Authorization' in self.session.headers:
                del self.session.headers['Authorization']
                
            response = self.make_request('GET', '/admin/leads')
            
            # Restore headers
            self.session.headers.update(headers)
            
            if response.status_code == 401:
                self.log_test("Admin Leads No Token", True, f"Status: {response.status_code}, Correctly rejected unauthorized request")
            else:
                self.log_test("Admin Leads No Token", False, f"Status: {response.status_code}, Expected 401, Response: {response.text}")
        except Exception as e:
            self.log_test("Admin Leads No Token", False, f"Exception: {str(e)}")
            
    def run_all_tests(self):
        """Run all tests in sequence"""
        print(f"🚀 Starting LDM Móveis Backend API Tests")
        print(f"Backend URL: {BACKEND_URL}")
        print("=" * 80)
        
        # Run all tests
        self.test_1_welcome_message()
        self.test_2_categories()
        self.test_3_products_basic()
        self.test_4_products_category_filter()
        self.test_5_products_featured()
        self.test_6_products_search()
        self.test_7_product_by_slug()
        self.test_8_create_lead()
        self.test_9_auth_wrong_credentials()
        self.test_10_auth_correct_credentials()
        self.test_11_auth_me()
        self.test_12_admin_stats()
        self.test_13_admin_leads()
        self.test_14_update_lead()
        self.test_15_create_product()
        self.test_16_update_product()
        self.test_17_delete_product()
        self.test_18_admin_leads_no_token()
        
        # Summary
        print("\n" + "=" * 80)
        print("📊 TEST SUMMARY")
        print("=" * 80)
        
        passed = sum(1 for result in self.test_results if result['success'])
        failed = len(self.test_results) - passed
        
        print(f"Total Tests: {len(self.test_results)}")
        print(f"Passed: {passed}")
        print(f"Failed: {failed}")
        
        if failed > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  - {result['test']}: {result['details']}")
                    
        return failed == 0

if __name__ == "__main__":
    tester = APITester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)