// Página única: qualquer botão "Book a ..." chama goBook(id).
// A seção de agendamento escuta o evento, seleciona o tratamento e a página rola até ela.
export function goBook(id) {
  if (id) window.dispatchEvent(new CustomEvent('book-treatment', { detail: id }))
  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
}
