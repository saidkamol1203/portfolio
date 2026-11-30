export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { name, contact, message } = req.body || {};

    if (!name || !contact || !message) {
        return res.status(400).json({ error: 'Barcha maydonlarni toldiring' });
    }

    const BOT_TOKEN = process.env.BOT_TOKEN;
    const CHAT_ID = process.env.CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
        return res.status(500).json({ error: 'Server sozlamalari toliq emas' });
    }

    const text =
        `🚀 <b>Portfoliodan yangi xabar!</b>\n\n` +
        `👤 <b>Ism:</b> ${escapeHtml(name)}\n` +
        `📞 <b>Aloqa:</b> ${escapeHtml(contact)}\n` +
        `💬 <b>Xabar:</b>\n${escapeHtml(message)}`;

    try {
        const tgRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text,
                parse_mode: 'HTML'
            })
        });

        if (!tgRes.ok) {
            return res.status(502).json({ error: 'Telegram API xatoligi' });
        }

        return res.status(200).json({ ok: true });
    } catch (err) {
        return res.status(500).json({ error: 'Tarmoq xatoligi' });
    }
}

function escapeHtml(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}