export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-semibold mb-3">Sobre nós</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Quem somos</a></li>
            <li><a href="#" className="hover:text-white">Trabalhe conosco</a></li>
            <li><a href="#" className="hover:text-white">Imprensa</a></li>
            <li><a href="#" className="hover:text-white">Sustentabilidade</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Atendimento</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Central de ajuda</a></li>
            <li><a href="#" className="hover:text-white">Fale conosco</a></li>
            <li><a href="#" className="hover:text-white">Trocas e devoluções</a></li>
            <li><a href="#" className="hover:text-white">Rastrear pedido</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Venda aqui</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Vender no MercadoShop</a></li>
            <li><a href="#" className="hover:text-white">Soluções para empresas</a></li>
            <li><a href="#" className="hover:text-white">Programa de afiliados</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Pagamentos</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Cartão de crédito</a></li>
            <li><a href="#" className="hover:text-white">Pix</a></li>
            <li><a href="#" className="hover:text-white">Boleto bancário</a></li>
            <li><a href="#" className="hover:text-white">MercadoPago</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
        © 2026 MercadoShop. Todos os direitos reservados.
      </div>
    </footer>
  );
}
