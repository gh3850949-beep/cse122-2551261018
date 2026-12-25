const anh = document.querySelector('#anh');
const cacNut = document.querySelectorAll('.thanh-nut button');
const thayDoiHieuUng = (nut) => {
  cacNut.forEach((n) => {
    const dangChon = n === nut;
    n.classList.toggle('active', dangChon);
    n.setAttribute('aria-pressed', String(dangChon));
  });

  anh.dataset.effect = nut.dataset.effect;
};

cacNut.forEach((nut) => {
  nut.addEventListener('click', () => {
    thayDoiHieuUng(nut);

    const thongBao = document.querySelector('p.sr-only');
    if (thongBao) {
      thongBao.textContent = 'Hiệu ứng: ' + nut.textContent;
    }
  });
});