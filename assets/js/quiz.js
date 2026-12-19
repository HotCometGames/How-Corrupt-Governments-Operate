/* =========================================================================
   Knowledge-check quizzes — Case Files 02–07.
   Markup: .quiz[data-quiz] containing .question[data-answer="index"]
   with radio inputs, optional .explain per question, and [data-quiz-check].
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  Array.prototype.forEach.call(document.querySelectorAll("[data-quiz]"), function (quiz) {
    var questions = Array.prototype.slice.call(quiz.querySelectorAll(".question"));
    var checkBtn = quiz.querySelector("[data-quiz-check]");
    var result = quiz.querySelector(".quiz__result");
    if (!questions.length || !checkBtn || !result) return;

    checkBtn.addEventListener("click", function () {
      var score = 0;
      questions.forEach(function (q, qi) {
        var answer = parseInt(q.getAttribute("data-answer"), 10);
        var picked = q.querySelector('input[type="radio"]:checked');
        var options = Array.prototype.slice.call(q.querySelectorAll(".option"));
        options.forEach(function (o) { o.classList.remove("is-correct", "is-wrong"); });
        var pickedIdx = picked ? parseInt(picked.value, 10) : -1;
        options.forEach(function (o, oi) {
          var val = parseInt(o.getAttribute("data-value"), 10);
          if (val === answer) o.classList.add("is-correct");
          else if (val === pickedIdx) o.classList.add("is-wrong");
          if (val !== answer) o.classList.remove("is-correct");
        });
        if (options[answer]) options[answer].classList.add("is-correct");
        var ex = q.querySelector(".explain");
        if (ex) ex.classList.add("is-shown");
        if (pickedIdx === answer) score++;
      });
      result.textContent = "Knowledge check — " + score + " of " + questions.length + " correct. " +
        (score === questions.length
          ? "You can name the mechanism."
          : "Read the notes under each question, then try again.");
      result.classList.add("is-shown");
    });
  });
})();
