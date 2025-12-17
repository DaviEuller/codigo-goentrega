const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

class WhatsAppService {
    constructor() {
        this.client = new Client({
            authStrategy: new LocalAuth(),
            puppeteer: { headless: true }
        });

        this.client.on('qr', qr => {
            qrcode.generate(qr, { small: true });
        });

        this.client.on('ready', () => {
            console.log('🤖 WhatsApp conectado');
        });

        this.client.initialize();
    }

    limparTelefone(telefone) {
        return telefone.replace(/\D/g, '');
    }

    async enviarCodigo(telefone, codigo) {
    const numeroLimpo = telefone.replace(/\D/g, '');
    const chatId = `55${numeroLimpo}@c.us`;

    const mensagem =
`🔐 *Código de verificação*

Seu código é: *${codigo}*
⏰ Válido por 5 minutos`;

    try {
        await this.client.sendMessage(chatId, mensagem);
        console.log(`📤 Código ${codigo} enviado para ${chatId}`);
        return true;
    } catch (err) {
        console.error('Erro ao enviar WhatsApp:', err.message);
        throw new Error('Falha ao enviar mensagem no WhatsApp');
    }
}

}

module.exports = new WhatsAppService();
