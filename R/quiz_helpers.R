# One question bank supplies the embedded HTML checks and printable answer keys.
render_chapter_quiz <- function(chapter = "all") {
  bank <- jsonlite::fromJSON("../site/quiz/questions.json", simplifyVector = FALSE)
  questions <- Filter(function(q) (chapter == "all" && identical(q$chapter_check, FALSE)) || (chapter != "all" && q$chapter == chapter && !identical(q$chapter_check, FALSE) && is.null(q$inline_check)), bank$questions)
  esc <- function(x) {
    escaped <- as.character(htmltools::htmlEscape(as.character(x), attribute = TRUE))
    # ASCII HTML entities survive Windows rendering locales without losing punctuation.
    paste(vapply(utf8ToInt(enc2utf8(escaped)), function(cp) {
      if (cp > 127L) sprintf("&#%d;", cp) else intToUtf8(cp)
    }, character(1)), collapse = "")
  }
  id <- paste0("quiz-", chapter)
  levels <- unique(vapply(questions, `[[`, character(1), "level"))
  default <- if ("core" %in% levels) "core" else "all"
  cat(sprintf('<div class="chapter-quiz quiz-surface" id="%s" data-default-route="%s">\n', id, default))
  if (length(levels) > 1) {
    cat(sprintf('<div class="quiz-controls"><label for="%s-route">Question set</label> <select id="%s-route" class="quiz-route"><option value="core">Basic planning</option><option value="all">All topics</option></select></div>\n', id, id))
  }
  if (chapter == "all") cat('<div class="quiz-controls"><label for="quiz-length">Length</label> <select class="quiz-length" id="quiz-length"><option value="full">Full set</option><option value="short">Short review (8 questions)</option></select></div>\n')
  cat('<details class="quiz-help quiz-controls"><summary>Quiz help</summary><p>All questions are optional. Only answered questions are scored. Each question has one best answer. You can revise your choices before selecting &ldquo;View results.&rdquo; Explanations and links appear with the results. Missed questions can be retried. Your choices are saved in this browser. A new attempt shuffles questions and answer options. Reopening preserves your attempt.</p></details>\n')
  cat('<form class="embedded-quiz-form"><div class="quiz-progress-row quiz-controls"><p class="quiz-progress" aria-live="polite"></p><progress class="quiz-progress-bar" aria-label="Questions answered" value="0" max="1"></progress></div><div class="quiz-questions">\n')
  for (i in seq_along(questions)) {
    q <- questions[[i]]
    name <- paste(id, q$id, sep = "-")
    cat(sprintf('<fieldset class="quiz-question" data-question="%s" data-level="%s" data-answer="%s" data-topic="%s"><legend><span class="quiz-number">%s</span>. %s</legend>\n', esc(q$id), q$level, q$answer, esc(bank$chapters[[q$chapter]]), i, esc(q$question)))
    if (!is.null(q$figure)) {
      file <- file.path("../site/quiz/figures", basename(q$figure$file))
      cat('<figure class="quiz-figure">', paste(readLines(file, warn=FALSE, encoding="UTF-8"),collapse="\n"),
        '<figcaption>', esc(q$figure$caption), '</figcaption></figure>\n')
    }
    for (j in seq_along(q$options)) {
      cat(sprintf('<label class="quiz-option"><input type="radio" name="%s" value="%s"> <span>%s. %s</span></label>\n',
                  name, j - 1L, LETTERS[j], esc(q$options[[j]])))
    }
    cat('</fieldset>\n')
  }
  cat('</div><button type="submit" class="quiz-controls">View results</button></form>\n')
  cat('<div class="quiz-results" hidden><p class="quiz-score" tabindex="-1"></p><div class="quiz-topics"></div><button type="button" class="quiz-continue" hidden>Return to skipped questions</button> <button type="button" class="quiz-retry">Retry missed questions</button> <button type="button" class="quiz-reset secondary">Try again</button></div>\n')
  cat('<details class="quiz-answer-key"><summary>Answers and explanations</summary>\n')
  for (i in seq_along(questions)) {
    q <- questions[[i]]
    cat(sprintf('<details class="quiz-answer" data-question="%s" data-level="%s"><summary class="quiz-answer-title"><span class="quiz-number">%s</span>. %s<span class="quiz-answer-status"></span></summary><p class="quiz-choice"></p><p>Correct answer: <span class="quiz-correct-option">%s. %s</span></p><p>%s</p><a href="https://katatam.github.io/sample-size-calculation/book/%s" target="_blank" rel="noopener">Review: %s</a>\n',
                esc(q$id), q$level, i, esc(q$question), LETTERS[q$answer + 1L], esc(q$options[[q$answer + 1L]]), esc(q$explanation), esc(q$link), esc(q$section)))
    if (!is.null(q$feedback)) {
      cat('<details class="quiz-option-feedback"><summary>Answer option explanations</summary>')
      for (j in seq_along(q$options)) cat('<p data-option="', j - 1L, '"><span class="quiz-option-text">', LETTERS[j], '. ', esc(q$options[[j]]), '</span>: ', esc(q$feedback[[j]]), '</p>', sep='')
      cat('</details>')
    }
    cat('</details>\n')

  }
  cat('</details></div>\n')
}
