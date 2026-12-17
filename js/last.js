$(document).ready(function () {

  $(".copy_btn").click(function () {

    const btn = $(this);
    const copy = btn.attr("data-copy");

    navigator.clipboard.writeText(copy).then(function () {

      clearTimeout(btn.data("timer"));

      btn.addClass("copied");
      btn.find(".copy_txt").text("COPIED!");

      const timer = setTimeout(function () {
        btn.removeClass("copied");
        btn.find(".copy_txt").text(copy);
      }, 2000);

      btn.data("timer", timer);

    }).catch(function () {
      window.prompt("아래 연락처를 복사해 주세요.", copy);
    });

  });

});