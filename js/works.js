
$(document).ready(function () {

  // 프로젝트 폴더 클릭
  $(".project_folder button").click(function () {

    // 이미 선택된 폴더라면 실행하지 않음
    if ($(this).hasClass("active")) {
      return;
    }

    // 클릭한 프로젝트 이름 가져오기
    const project = $(this).data("project");

    // 폴더 활성화
    $(".project_folder button").removeClass("active");
    $(this).addClass("active");

    // 프로젝트 콘텐츠 전환
    $(".project_detail").removeClass("active");
    $("#project_" + project).addClass("active");

    // 콘텐츠 등장 애니메이션
    gsap.fromTo("#project_" + project,
      {
        opacity: 0,
        y: 15
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
        overwrite: true,
        clearProps: "opacity,transform"
      }
    );

    ScrollTrigger.refresh();

  });

/* =========================
   2D GRAPHICS & ILLUSTRATION
========================= */

$(document).ready(function () {

  const $anotherBtn = $(".another_btn");
  const $anotherWindow = $(".another_window");
  const $artPopup = $(".art_popup");

  let anotherTl;
  let history = ["illustration"];
  let historyIndex = 0;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* 카드뉴스 무한 반복 */

  $(".card_track").each(function () {
    if ($(this).children(".card_list").length === 1) {
      $(this).children(".card_list").clone()
        .attr("aria-hidden", "true")
        .appendTo(this);
    }
  });


  /* another works 윈도우 열기 */

  function openAnother() {

    if (anotherTl) anotherTl.kill();

    $anotherWindow.prop("hidden", false);
    $anotherBtn.addClass("active").attr("aria-expanded", "true");

    const windowHeight = $anotherWindow.outerHeight();
    const headerHeight = $anotherWindow.find(".another_header").outerHeight() + 4;
    const foldHeight = Math.max(0, windowHeight - headerHeight);

    const folded = `inset(0px 0% ${foldHeight}px 0%)`;
    const initial = `inset(0px 45% ${foldHeight}px 45%)`;

    const $content = $anotherWindow.find(".another_browser, .another_body");

    anotherTl = gsap.timeline();

    anotherTl
      .set($anotherWindow, {
        autoAlpha: 1,
        clipPath: initial
      })
      .set($content, {
        autoAlpha: 0
      })
      .to($anotherWindow, {
        clipPath: folded,
        duration: 0.25,
        ease: "power2.out"
      })
      .to($anotherWindow, {
        clipPath: "inset(0px 0% 0px 0%)",
        duration: 0.45,
        ease: "power1.inOut"
      }, "+=0.03")
      .to($content, {
        autoAlpha: 1,
        duration: 0.2
      }, "-=0.1")
      .set($anotherWindow, {
        clearProps: "clipPath"
      });

    if (reducedMotion) anotherTl.progress(1);

  }


  /* another works 윈도우 닫기 */

  function closeAnother() {

    if (anotherTl) anotherTl.kill();

    const windowHeight = $anotherWindow.outerHeight();
    const headerHeight = $anotherWindow.find(".another_header").outerHeight() + 4;
    const foldHeight = Math.max(0, windowHeight - headerHeight);

    const folded = `inset(0px 0% ${foldHeight}px 0%)`;
    const closed = `inset(0px 50% ${foldHeight}px 50%)`;

    const $content = $anotherWindow.find(".another_browser, .another_body");

    $anotherBtn.removeClass("active").attr("aria-expanded", "false");

    anotherTl = gsap.timeline({
      onComplete: function () {
        $anotherWindow.prop("hidden", true);

        gsap.set($anotherWindow, {
          clearProps: "clipPath,opacity,visibility"
        });
      }
    });

    anotherTl
      .to($content, {
        autoAlpha: 0,
        duration: 0.15
      })
      .to($anotherWindow, {
        clipPath: folded,
        duration: 0.3,
        ease: "power1.inOut"
      }, "-=0.05")
      .to($anotherWindow, {
        clipPath: closed,
        duration: 0.2,
        ease: "power2.in"
      });

    if (reducedMotion) anotherTl.progress(1);

  }


  /* 폴더 클릭 */

  $anotherBtn.click(function () {

    if ($(this).hasClass("active")) {
      closeAnother();
    } else {
      openAnother();
    }

  });


  /* 닫기 버튼 */

  $(".another_close").click(function () {
    closeAnother();
  });


  /* 카테고리 전환 */

  function showTab(tab) {

    $(".another_menu button").removeClass("active");
    $('.another_menu button[data-tab="' + tab + '"]').addClass("active");

    $(".another_panel").removeClass("active");
    $("#another_" + tab).addClass("active");

    $(".another_address").text(
      "HYEYEON'S PORTFOLIO / WORKS / 2D GRAPHICS & ILLUSTRATION / " + tab.toUpperCase()
    );

    $(".another_content").scrollTop(0);

    $(".another_prev").prop("disabled", historyIndex === 0);
    $(".another_next").prop("disabled", historyIndex === history.length - 1);

  }


  /* 카테고리 클릭 */

  $(".another_menu button").click(function () {

    if ($(this).hasClass("active")) return;

    const tab = $(this).data("tab");

    history = history.slice(0, historyIndex + 1);
    history.push(tab);
    historyIndex = history.length - 1;

    showTab(tab);

  });


  /* 뒤로 가기 */

  $(".another_prev").click(function () {

    if (historyIndex > 0) {
      historyIndex--;
      showTab(history[historyIndex]);
    }

  });


  /* 앞으로 가기 */

  $(".another_next").click(function () {

    if (historyIndex < history.length - 1) {
      historyIndex++;
      showTab(history[historyIndex]);
    }

  });


  /* 일러스트 이미지 확대 */

  $(".art_list button").click(function () {

    const src = $(this).find("img").attr("src");
    const alt = $(this).find("img").attr("alt");

    $(".art_popup_content img").attr({
      src: src,
      alt: alt
    });

    $artPopup.prop("hidden", false);

    gsap.fromTo($artPopup,
      { opacity: 0 },
      {
        opacity: 1,
        duration: reducedMotion ? 0 : 0.25,
        overwrite: true
      }
    );

  });


  /* 이미지 확대 팝업 닫기 */

  function closeArt() {

    gsap.to($artPopup, {
      opacity: 0,
      duration: reducedMotion ? 0 : 0.2,
      overwrite: true,
      onComplete: function () {
        $artPopup.prop("hidden", true);
      }
    });

  }


  $(".art_popup_close").click(function () {
    closeArt();
  });


  /* 팝업 바깥 영역 클릭 시 닫기 */

  $artPopup.click(function (e) {

    if (e.target === this) {
      closeArt();
    }

  });


  /* ESC 키로 닫기 */

  $(document).keydown(function (e) {

    if (e.key === "Escape") {

      if (!$artPopup.prop("hidden")) {
        closeArt();
      } else if ($anotherBtn.hasClass("active")) {
        closeAnother();
      }

    }

  });

});

});
