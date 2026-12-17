
$(document).ready(function () {

  const $folderBtn = $(".profile_folder button");
  const $detailWindow = $(".detail_window");

  const $profileContent = $(".profile_content");
  const $profileTmi = $(".profile_tmi");
  const $tmiBtn = $(".btn_tmi");

  let isTmi = false;
  let isAnimating = false;
  let windowTl = null;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* =========================
     상세 윈도우 열기
  ========================= */

  function openWindow($target, folder) {

    const $content = $target.find(".detail_content");
    const bars = $target.find(".skill_bar span").toArray();

    $target.prop("hidden", false);

    // 헤더 높이를 기준으로 접힌 영역 계산
    const windowHeight = $target.outerHeight();
    const headerHeight = $target.find(".detail_header").outerHeight() + 4;
    const foldHeight = Math.max(0, windowHeight - headerHeight);

    const folded = `inset(0px 0% ${foldHeight}px 0%)`;
    const initial = `inset(0px 45% ${foldHeight}px 45%)`;

    windowTl = gsap.timeline();

    windowTl

      // 초기 상태
      .set($target, {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        clipPath: initial
      })

      .set($content, {
        autoAlpha: 0,
        y: 0
      })

      // 가로로 펼쳐지기
      .to($target, {
        clipPath: folded,
        duration: 0.25,
        ease: "power2.out"
      })

      // 위에서 아래로 펼쳐지기
      .to($target, {
        clipPath: "inset(0px 0% 0px 0%)",
        duration: 0.45,
        ease: "power1.inOut"
      }, "+=0.03")

      // 내부 콘텐츠 등장
      .to($content, {
        autoAlpha: 1,
        duration: 0.2,
        ease: "power1.out"
      }, "-=0.1")

      // 애니메이션 속성 초기화
      .set($target, {
        clearProps: "clipPath"
      });


    /* SKILL 게이지 애니메이션 */

    if (folder === "skill" && bars.length) {

      windowTl

        .set(bars, {
          scaleX: 0
        }, 0)

        .to(bars, {
          scaleX: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power2.out"
        }, "-=0.1");

    }

    if (reducedMotion) {
      windowTl.progress(1);
    }

  }


  /* =========================
     상세 윈도우 닫기
  ========================= */

  function closeWindow($target) {

    if (windowTl) {
      windowTl.kill();
    }

    const $content = $target.find(".detail_content");

    const windowHeight = $target.outerHeight();
    const headerHeight = $target.find(".detail_header").outerHeight() + 4;
    const foldHeight = Math.max(0, windowHeight - headerHeight);

    const folded = `inset(0px 0% ${foldHeight}px 0%)`;
    const closed = `inset(0px 50% ${foldHeight}px 50%)`;

    windowTl = gsap.timeline({

      onComplete: function () {

        $target.prop("hidden", true);

        gsap.set($target, {
          clearProps: "clipPath,opacity,visibility,transform"
        });

      }

    });

    windowTl

      // 내부 콘텐츠 숨기기
      .to($content, {
        autoAlpha: 0,
        duration: 0.15,
        ease: "power1.in"
      })

      // 아래에서 위로 접히기
      .to($target, {
        clipPath: folded,
        duration: 0.3,
        ease: "power1.inOut"
      }, "-=0.05")

      // 가로로 접히기
      .to($target, {
        clipPath: closed,
        duration: 0.2,
        ease: "power2.in"
      });

    if (reducedMotion) {
      windowTl.progress(1);
    }

  }


  /* =========================
     폴더 클릭
  ========================= */

  $folderBtn.on("click", function () {

    const $btn = $(this);
    const folder = $btn.data("folder");
    const $target = $("#detail_" + folder);

    if (!$target.length) return;

    // 기존 애니메이션 중지
    if (windowTl) {
      windowTl.kill();
    }

    // 같은 폴더를 다시 클릭한 경우
    if ($btn.hasClass("active")) {

      $btn
        .removeClass("active")
        .attr("aria-expanded", "false");

      closeWindow($target);

      return;

    }

    // 기존 폴더 선택 해제
    $folderBtn
      .removeClass("active")
      .attr("aria-expanded", "false");

    // 기존 상세 윈도우 숨기기
    $detailWindow.prop("hidden", true);

    // 기존 애니메이션 속성 초기화
    gsap.set($detailWindow.toArray(), {
      clearProps: "clipPath,opacity,visibility,transform"
    });

    // 클릭한 폴더 활성화
    $btn
      .addClass("active")
      .attr("aria-expanded", "true");

    // 해당 상세 윈도우 열기
    openWindow($target, folder);

  });


  /* =========================
     상세 윈도우 X 버튼
  ========================= */

  $(".detail_close").on("click", function () {

    const $window = $(this).closest(".detail_window");

    const folder = $window.attr("id").replace("detail_", "");

    $folderBtn
      .filter('[data-folder="' + folder + '"]')
      .removeClass("active")
      .attr("aria-expanded", "false");

    closeWindow($window);

  });


  /* =========================
     기본 프로필 / TMI 전환
  ========================= */

  $tmiBtn.on("click", function () {

    if (isAnimating) return;

    isAnimating = true;

    const $current = isTmi ? $profileTmi : $profileContent;
    const $next = isTmi ? $profileContent : $profileTmi;

    const tmiTl = gsap.timeline({

      onComplete: function () {
        isAnimating = false;
      }

    });

    tmiTl

      // 기존 화면 위로 접히기
      .to($current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.3,
        ease: "power1.inOut"
      })

      // 화면 교체
      .call(function () {

        $current.prop("hidden", true);
        $next.prop("hidden", false);

        isTmi = !isTmi;

        // 화살표 방향 변경
        $tmiBtn.find("i")
          .toggleClass("bi-chevron-down", !isTmi)
          .toggleClass("bi-chevron-up", isTmi);

        // 접근성 속성 변경
        $tmiBtn.attr(
          "aria-label",
          isTmi ? "기본 프로필 보기" : "숨겨진 프로필 보기"
        );

        $tmiBtn.attr("aria-expanded", String(isTmi));

      })

      // 새로운 화면 초기 상태
      .set($next, {
        autoAlpha: 1,
        y: 0,
        clipPath: "inset(0% 0% 100% 0%)"
      })

      // 위에서 아래로 펼쳐지기
      .to($next, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.45,
        ease: "power1.inOut"
      })

      .set($next, {
        clearProps: "clipPath"
      });

    if (reducedMotion) {
      tmiTl.progress(1);
    }

  });


  $(document).ready(function () {

  $(".btn_profile_close").click(function () {

    const rect = this.getBoundingClientRect();

    for (let i = 0; i < 10; i++) {

      const heart = $('<i class="bi bi-heart-fill pixel_heart"></i>');

      heart.css({
        left: rect.left + rect.width / 2,
        top: rect.top + rect.height / 2,
        color: i % 2 ? "#000" : "#D2FF00"
      }).appendTo("body");

      gsap.fromTo(heart[0], {
        xPercent: -50,
        yPercent: -50,
        opacity: 1
      }, {
        x: gsap.utils.random(-100, 100),
        y: gsap.utils.random(-100, 100),
        opacity: 0,
        duration: 1.2,
        onComplete: function () {
          heart.remove();
        }
      });

    }

  });

});

  /* =========================
     접근성 초기 설정
  ========================= */

  $folderBtn.attr("aria-expanded", "false");
  $tmiBtn.attr("aria-expanded", "false");

});
