import { Resend } from "resend"

const resend = new Resend(process.env.AUTH_RESEND_KEY)

export async function sendWelcomeEmail(to: string, name: string) {
  return resend.emails.send({
    from: "Transporte FCRS <noreply@transportefcrs.com.br>",
    to,
    subject: "Bem-vindo ao Transporte FCRS!",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0000FF;">Bem-vindo ao Transporte FCRS!</h1>
        <p>Olá ${name || ""},</p>
        <p>Sua conta foi criada com sucesso. Você tem <strong>14 dias de trial gratuito</strong> para experimentar todos os recursos premium.</p>
        <p>Com o Transporte FCRS você pode:</p>
        <ul>
          <li>Montar visualmente a sua mudança com o canvas interativo</li>
          <li>Comparar transportadoras lado a lado</li>
          <li>Receber cotações instantâneas</li>
          <li>Organizar todos os seus itens por categoria</li>
        </ul>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard"
           style="background: #0000FF; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin-top: 16px;">
          Acessar Dashboard
        </a>
        <p style="color: #737373; margin-top: 32px; font-size: 14px;">
          Qualquer dúvida, entre em contato com nosso suporte.
        </p>
      </div>
    `,
  })
}

export async function sendTrialEndingEmail(to: string, name: string, daysLeft: number) {
  return resend.emails.send({
    from: "Transporte FCRS <noreply@transportefcrs.com.br>",
    to,
    subject: `Seu trial termina em ${daysLeft} dias`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0000FF;">Seu trial está terminando</h1>
        <p>Olá ${name || ""},</p>
        <p>Seu período de trial gratuito termina em <strong>${daysLeft} dias</strong>.</p>
        <p>Para continuar usando todos os recursos, assine o plano PRO por apenas <strong>R$ 29,90/mês</strong>.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/settings/billing"
           style="background: #0000FF; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin-top: 16px;">
          Assinar PRO
        </a>
      </div>
    `,
  })
}

export async function sendSubscriptionConfirmationEmail(to: string, name: string) {
  return resend.emails.send({
    from: "Transporte FCRS <noreply@transportefcrs.com.br>",
    to,
    subject: "Assinatura PRO confirmada!",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0000FF;">Assinatura PRO ativada!</h1>
        <p>Olá ${name || ""},</p>
        <p>Sua assinatura PRO foi ativada com sucesso. Agora você tem acesso a todos os recursos ilimitados.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard"
           style="background: #0000FF; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin-top: 16px;">
          Acessar Dashboard
        </a>
      </div>
    `,
  })
}
