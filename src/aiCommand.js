import { buildWhatsAppIntroUrl } from './utils/whatsapp'

export const aiCommand = {
  trigger: 'onEscolherClick',
  action: async (context) => {
    context.showModal({
      title: 'Bulldog Cardápio Digital',
      description: `Para prosseguir, autorize o acesso ao serviço e entre em contato com nosso parceiro:\nRenato Marques David\nEmail: renatomarquesdavid@gmail.com\nTelefone: (21) 98705-1725`,
      confirmText: 'Autorizar acesso',
      cancelText: 'Entrar em contato',
      onConfirm: () => {
        window.open(
          buildWhatsAppIntroUrl('Olá Renato, gostaria de solicitar a liberação de acesso ao cardápio digital para continuar com a ativação do serviço.'),
          '_blank'
        )
      },
      onContact: () => {
        window.open('mailto:renatomarquesdavid@gmail.com', '_blank')
      },
    })
  },
}
