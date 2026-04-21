import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { CheckCircle2, MessageCircle, Ruler, Package } from 'lucide-react';
import { STORE } from '../mock';

const ProductModal = ({ product, open, onOpenChange }) => {
  if (!product) return null;
  const wa = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Olá! Tenho interesse no produto: ${product.name} (SKU: ${product.sku}). Poderia me enviar orçamento?`)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="bg-gray-50 aspect-square">
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-6" />
          </div>
          <div className="p-6 flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-[#0e2a47] text-left pr-6">
                {product.name}
              </DialogTitle>
            </DialogHeader>
            <div className="mt-4 space-y-3 text-sm text-gray-700 flex-1">
              <div className="flex items-center gap-2 text-green-700 font-semibold">
                <CheckCircle2 size={16} /> {product.stock} unidades em estoque
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Package size={16} /> SKU: {product.sku}
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Ruler size={16} /> Dimensões sob consulta
              </div>
              <div className="pt-2 border-t border-gray-100">
                <p className="text-gray-600">
                  Produto disponibilizado por <strong className="text-[#0e2a47]">{STORE.name}</strong>.
                  Solicite um orçamento personalizado via WhatsApp para conferir preços e condições especiais.
                </p>
              </div>
            </div>
            <div className="mt-5 pt-5 border-t border-gray-100 space-y-2">
              <div className="text-xs text-gray-500">Preço: Consultar orçamento</div>
              <a href={wa} target="_blank" rel="noreferrer" className="block">
                <Button className="w-full bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full h-12 font-bold">
                  <MessageCircle size={16} className="mr-2" /> Solicitar Orçamento
                </Button>
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;
