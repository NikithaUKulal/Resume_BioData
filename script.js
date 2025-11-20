// 🌸 Fade-in animation after page load (no scrolling)
$(document).ready(function () {
  // Wait for half a second before starting the animation
  setTimeout(function () {
    $(".fade").each(function (index) {
      // Add 'visible' class with a staggered delay for each element
      var element = $(this);
      setTimeout(function () {
        element.addClass("visible");
      }, index * 300); // 300ms delay between each fade-in
    });
  }, 300); // initial delay after page load
});


  // Scroll to top when clicking link
  $("#scrollTop").click(function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, "slow");
  });
