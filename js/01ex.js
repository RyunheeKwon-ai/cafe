$(function () {
  $(".listbox>ul").hide();
  $(".listbox>ul:first-child").show();

  $(".menu li").on("click", function () {
    let i = $(this).index();
    $(".list").fadeOut(300);
    $(".list").eq(i).fadeIn(300);

    $(".menu li").removeClass("on");
    $(this).addClass("on");
  });
});
