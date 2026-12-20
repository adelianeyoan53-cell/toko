const QRIS_SRC = 'qris.png'; // ganti dengan nama/path gambar QRIS kamu

function openPay() {
    if (!lastOrder) return;
    $('pay-code').textContent = lastOrder.code;
    $('pay-total').textContent = fmtRp(lastOrder.total) + (lastOrder.approx ? '+' : '');
    $('pay-approx').classList.toggle('hidden', !lastOrder.approx);
    $('pay-qris').src = QRIS_SRC;
    $('pay-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closePay() {
    $('pay-modal').classList.add('hidden');
    document.body.style.overflow = '';
}

function contactAdmin() {
    if (!lastOrder) return;
    const text = `Misi min, saya sudah buat pesanan *${lastOrder.code}*\n` +
        `${lastOrder.adminText ? lastOrder.adminText.split('\n').slice(1).join('\n') : lastOrder.item + ' x' + lastOrder.qty + '\nAtas nama ' + lastOrder.nama}\n` +
        `Total: ${fmtRp(lastOrder.total)}${lastOrder.approx ? '+' : ''}\n\n` +
        `Saya kirim list dan bukti transfer di chat ini ya.`;
    window.open(`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(text)}`, '_blank');
}