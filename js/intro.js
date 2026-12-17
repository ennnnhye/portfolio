
$(document).ready(function () {

  AOS.init();
  gsap.registerPlugin(ScrollTrigger);

  const $html = $("html");
  const $header = $("#header");
  const $scrollTxt = $(".scroll_txt");
  const $gnbLinks = $header.find(".gnb a");
  const $loadingNum = $(".loading_num");
  const $loadingBar = $(".loading_bar span");
  const $loadingTxt = $(".loading_txt");

  const loading = { value: 0 };
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  $(".btn_close").click(function () {
        $(window).scrollTop(0);
    });

  /* 01. INTRO */

  $html.addClass("is-loading");

  const introTl = gsap.timeline({
    defaults: {
      ease: "power3.inOut"
    },
    onComplete: function () {
      $html.removeClass("is-loading");
      ScrollTrigger.refresh();
      updateGnb();
    }
  });

  introTl

    // 초기 상태

    .set(".intro_window", {
      width: 0,
      height: 0,
      borderRadius: 20,
      autoAlpha: 0
    })

    .set("#header", {
      backgroundColor: "#D2FF00",
      height: "35px"
    })

    .set(".intro_content", {
      height: "calc(100% - 35px)"
    })

    .set(
      "#header nav, .window_btn, .intro_loading, .intro_title, .intro_start, .dot, .scroll_txt, .intro_bg",
      { autoAlpha: 0 }
    )

    .set(".intro_title span, .intro_title strong", {
      clipPath: "inset(100% 0 0 0)",
      y: 60
    })


    // 로딩 윈도우 생성

    .to(".intro_window", {
      width: "30%",
      height: "30%",
      autoAlpha: 1,
      duration: 0.8,
      ease: "power4.inOut"
    }, "+=0.2")

    .to(".intro_loading", {
      autoAlpha: 1,
      duration: 0.3,
      ease: "power2.out"
    }, "-=0.15")


    // 로딩 진행

    .to(loading, {
      value: 100,
      duration: 1.5,
      ease: "none",

      onUpdate: function () {

        const num = Math.round(loading.value);

        $loadingNum.text(num + "%");
        $loadingBar.css("width", num + "%");

        $loadingTxt.text(
          num < 35 ? "INITIALIZING..." :
            num < 85 ? "LOADING WORKS..." :
              "READY TO EXPLORE"
        );

      }
    })

    .to(".intro_loading", {
      autoAlpha: 0,
      duration: 0.25,
      ease: "power2.in"
    }, "+=0.1")


    // 가로 확장 및 세로 압축

    .to(".intro_window", {
      width: "70%",
      height: "10%",
      duration: 0.7,
      ease: "power4.inOut"
    })


    // 최종 윈도우 확장

    .addLabel("open", "+=0.08")

    .to(".intro_window", {
      width: "88%",
      height: "80%",
      borderRadius: 30,
      duration: 1.1,
      ease: "power4.inOut"
    }, "open")

    .to("#intro", {
      backgroundColor: "#F2F1ED",
      duration: 1.1,
      ease: "power4.inOut"
    }, "open")


    // 헤더 전환

    .to("#header", {
      backgroundColor: "#000",
      height: "var(--header-height)",
      duration: 0.7
    }, "open+=0.15")

    .to(".intro_content", {
      height: "calc(100% - var(--header-height))",
      duration: 0.7
    }, "open+=0.15")


    // 배경 그래픽 등장

    .to(".intro_bg", {
      autoAlpha: 1,
      duration: 0.9,
      ease: "power2.out"
    }, "open+=0.3")


    // 헤더 메뉴 및 버튼 등장

    .fromTo("#header nav", {
      autoAlpha: 0,
      y: -30
    }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.65,
      ease: "power3.out"
    }, "open+=0.6")

    .to(".window_btn", {
      autoAlpha: 1,
      duration: 0.6
    }, "open+=0.65")


    // 메인 타이틀 등장

    .set(".intro_title", {
      autoAlpha: 1
    }, "open+=0.65")

    .to(".intro_title span, .intro_title strong", {
      clipPath: "inset(0% 0 0 0)",
      y: 0,
      duration: 0.9,
      stagger: 0.13,
      ease: "power4.out"
    }, "open+=0.65")


    // 도트 그래픽 등장

    .to(".dot", {
      autoAlpha: 1,
      duration: 0.8,
      ease: "power2.out"
    }, "open+=0.9")


    
    // Let's dig in! 등장

    .to(".intro_start", {
      autoAlpha: 1,
      duration: 0.6,
      ease: "power3.out",

      onComplete: function () {
        gsap.set(".intro_start", {
          clearProps: "opacity,visibility"
        });

        $(".intro_start").addClass("is-ready");
      }

    }, "open+=1.2")


    // 스크롤 안내 등장

    .to(".scroll_txt", {
      autoAlpha: 1,
      duration: 0.5
    }, "open+=1.5");


  /* 02. SCROLL TO EXPLORE */

  const scrollText = $scrollTxt.text().trim();

  const letters = scrollText.split("").map(function (char, i) {

    const letter = char === " " ? "&nbsp;" : char;

    return `
      <span class="letter" style="--i: ${i}" aria-hidden="true">
        <span class="letter_inner">
          <span>${letter}</span>
          <span>${letter}</span>
        </span>
      </span>
    `;

  }).join("");

  $scrollTxt
    .attr("aria-label", scrollText)
    .html(letters);


  /* 03. HEADER FIXED */

  ScrollTrigger.create({
    trigger: ".intro_window",
    start: "top top",

    onEnter: function () {
      $header.removeClass("is-return")
        .addClass("is-fixed");
    },

    onLeaveBack: function () {
      $header.removeClass("is-fixed")
        .addClass("is-return");
    }
  });

  $header.on("animationend", function (e) {
    if (e.originalEvent.animationName === "header_return") {
      $header.removeClass("is-return");
    }
  });


  /* 04. GNB SCROLL SPY */

  function updateGnb() {

    const scrollPosition =
      $(window).scrollTop() + $header.outerHeight() + 10;

    let current = "";

    $gnbLinks.each(function () {

      const target = $(this).attr("href");
      const $section = $(target);

      if ($section.length && scrollPosition >= $section.offset().top) {
        current = target;
      }

    });

    $gnbLinks.each(function () {

      const $link = $(this);

      $link.toggleClass(
        "active",
        $link.attr("href") === current
      );

    });

  }

  $(window).on("scroll resize load", updateGnb);

  updateGnb();


  /* 05. REDUCED MOTION */

  if (reducedMotion) {

    introTl.progress(1);

    $(".pixel, .intro_start").css("animation", "none");

  }

});
