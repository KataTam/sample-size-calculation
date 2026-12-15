# Shared presentation for optional guidance and readable calculator results.
activity_help <- function(..., for_input = NULL) {
  content <- shiny::tagList(...)
  if (!is.null(for_input)) return(shiny::tags$div(class = "input-guidance-source",
    `data-for` = for_input, ...))
  if (nchar(gsub("<[^>]+>", "", as.character(content))) <= 140)
    return(shiny::helpText(...))
  shiny::tags$details(class = "activity-help", shiny::tags$summary("Help"), shiny::tags$p(...))
}
activity_text_input <- function(inputId, label, model_answer, help, rows = 4, width = "100%") {
  shiny::tagList(shiny::textAreaInput(inputId, label, rows = rows, width = width,
      placeholder = "Your answer"),
    shiny::tags$div(class = "input-guidance-source", `data-for` = inputId,
      `data-model` = model_answer, help))
}
activity_model_answers <- function(session, answers, ids) {
  shiny::observe({
    values <- tryCatch(answers(), error = function(e)
      stats::setNames(as.list(rep("An example will be available when the current calculation inputs are valid.", length(ids))), ids))
    session$sendCustomMessage("activity-model-answers", values)
  })
}
activity_guidance_script <- function() {
  read_asset <- function(name) {
    candidates <- c(file.path("../../site", name), file.path("site", name), name)
    file <- candidates[file.exists(candidates)][1]
    if (is.na(file)) stop("Missing shared app guidance asset: ", name)
    paste(readLines(file, warn = FALSE, encoding = "UTF-8"), collapse = "\n")
  }
  native_assets <- c("../../site/vendor/reports", "site/vendor/reports")
  native_assets <- native_assets[dir.exists(native_assets)]
  asset_setup <- ""
  if (length(native_assets)) {
    shiny::addResourcePath("report-assets", normalizePath(native_assets[1], winslash = "/"))
    asset_setup <- "window.SampleSizeReportAssets=new URL('/report-assets/',location.href).href;"
  }
  paste0(asset_setup, "(function(){const style=document.createElement('style');style.textContent=",
    jsonlite::toJSON(paste(read_asset("app-layout.css"), read_asset("input-guidance.css"), read_asset("inline-app.css")), auto_unbox = TRUE),
    ";document.head.append(style);})();\n", read_asset("inline-app-client.js"), "\n", read_asset("input-guidance.js"), "\n", read_asset("app-layout.js"), "\n", read_asset("study-work.js"), "\n", read_asset("plan-transfer.js"), "\n", read_asset("report-exports.js"))
}
activity_details <- function(title, ...) shiny::tags$details(class = "activity-details", shiny::tags$summary(title), ...)
activity_description <- function(...) shiny::tags$details(class = "activity-description activity-details",
  shiny::tags$summary("Description"), ...)
activity_count_result <- function(x) shiny::tags$div(class = "calculation-result",
  shiny::tags$p(paste(x$n_per_group, "participants per group for analysis")),
  shiny::tags$p(paste(x$total_n, "participants in total for analysis")),
  if (x$dropout_rate > 0) shiny::tags$p(paste("Recruitment target:", x$total_with_dropout, "in total")))

# Browser activity links and portable sample size calculation reports. Statistical methods live in
# sample_size_functions.R; these helpers validate UI state before applying it.
lab_input_defaults <- function() list(
  outcome = "means", goal = "testing", expected_m = 4, expected_p = .4, plan_delta = 3, plan_sd = 5,
  plan_p0 = .3, plan_p1 = .6, threshold_m = 2, threshold_p = .2,
  width_m = 4, width_p = .2, alpha = .05, target_power = .8,
  missing_mode = "off", missing_n = 60, fixed_n = 60, dropout = .1, recruit_cap = 200, reality = "same",
  true_delta = 1, true_sd = 7, true_p0 = .3, true_p1 = .4,
  seed = 20260914, B = 1000, pain_population = "difference", compare_populations = FALSE,
  journey_repetitions = 20, stage = "Explore assumptions")

study_input_defaults <- function() list(
  study_question = "", study_design = "two_groups", clinical_relevance = "",
  participant_burden = "", evidence_sources = "", eligible_monthly = 20,
  consent_fraction = .7, recruitment_months = 12, justification = "")

validate_lab_inputs <- function(values, complete = TRUE) {
  if (!is.list(values) || is.null(names(values)) || anyDuplicated(names(values)))
    stop("Study inputs must be a named object.", call. = FALSE)
  defaults <- lab_input_defaults()
  if (any(!names(values) %in% names(defaults)))
    stop("This plan contains unsupported lab inputs.", call. = FALSE)
  enums <- list(missing_mode = c("off", "complete", "equal", "differential", "selective"), outcome = c("means", "proportions"),
    goal = c("testing", "precision", "fixed"), reality = c("same", "null", "custom"), pain_population = c("difference", "equal"),
    stage = c("Explore assumptions", "Compare assumptions", "One study", "Many studies", "My study", "Justify and communicate", "Methods"))
  ranges <- list(missing_n = c(2, 100000), expected_m = c(-1e6, 1e6), expected_p = c(-1, 1),
    plan_delta = c(-1e6, 1e6), plan_sd = c(.1, 1e6),
    plan_p0 = c(.01, .99), plan_p1 = c(.01, .99), threshold_m = c(.1, 1e6),
    threshold_p = c(.001, 1), width_m = c(.1, 1e6), width_p = c(.001, 2),
    alpha = c(.001, .1), target_power = c(.5, .99), fixed_n = c(2, 100000),
    dropout = c(0, .5), recruit_cap = c(4, 200000), true_delta = c(-1e6, 1e6),
    true_sd = c(.1, 1e6), true_p0 = c(.01, .99), true_p1 = c(.01, .99),
    seed = c(0, 2147483647), B = c(2, 10000), journey_repetitions = c(2, 10000))
  for (name in names(values)) {
    value <- values[[name]]
    if (name == "compare_populations") {
      if (!is.logical(value) || length(value) != 1 || is.na(value)) stop("Invalid population comparison selection.", call. = FALSE)
    } else if (name %in% names(enums)) {
      if (!is.character(value) || length(value) != 1 || is.na(value) || !value %in% enums[[name]])
        stop(paste("Invalid", name, "selection."), call. = FALSE)
    } else {
      limits <- ranges[[name]]
      if (!is.numeric(value) || length(value) != 1 || !is.finite(value) ||
          value < limits[1] || value > limits[2])
        stop(paste("Invalid", name, "value."), call. = FALSE)
      if (name %in% c("missing_n", "fixed_n", "recruit_cap", "seed", "B", "journey_repetitions") && value != floor(value))
        stop(paste(name, "must be an integer."), call. = FALSE)
    }
  }
  if (complete) utils::modifyList(defaults, values) else values
}

validate_study_inputs <- function(values, complete = TRUE) {
  if (!is.list(values) || is.null(names(values)) || anyDuplicated(names(values)))
    stop("Study details must be a named object.", call. = FALSE)
  # Older saved plans may contain retired financial fields; ignore them on import.
  values <- values[!names(values) %in% c("cost_base", "cost_per_patient")]
  defaults <- study_input_defaults()
  if (any(!names(values) %in% names(defaults))) stop("Unsupported study detail.", call. = FALSE)
  designs <- c("two_groups", "paired", "single_proportion", "observational", "diagnostic", "prediction", "other")
  limits <- list(eligible_monthly = c(0, 1e6), consent_fraction = c(0, 1),
    recruitment_months = c(0, 1200))
  for (name in names(values)) {
    value <- values[[name]]
    if (name %in% names(limits)) {
      if (!is.numeric(value) || length(value) != 1 || !is.finite(value) ||
          value < limits[[name]][1] || value > limits[[name]][2])
        stop(paste("Invalid", name, "value."), call. = FALSE)
    } else {
      if (!is.character(value) || length(value) != 1 || is.na(value) || nchar(value) > 10000)
        stop(paste("Invalid", name, "text."), call. = FALSE)
      if (name == "study_design" && !value %in% designs) stop("Unsupported study design.", call. = FALSE)
    }
  }
  if (complete) utils::modifyList(defaults, values) else values
}

apply_lab_inputs <- function(session, values) {
  values <- validate_lab_inputs(values)
  sliders <- c("plan_p0", "plan_p1", "alpha", "target_power", "dropout", "true_p0", "true_p1", "expected_p", "threshold_p", "width_p")
  selectors <- c("outcome", "goal", "reality", "missing_mode")
  for (name in names(values)) {
    if (name == "stage") shiny::updateTabsetPanel(session, "stage", selected = if(values[[name]] == "Methods") "Justify and communicate" else values[[name]])
    else if (name %in% sliders) shiny::updateSliderInput(session, name, value = values[[name]])
    else if (name == "pain_population") shiny::updateRadioButtons(session, name, selected = values[[name]])
    else if (name == "compare_populations") shiny::updateCheckboxInput(session, name, value = values[[name]])
    else if (name %in% selectors) shiny::updateSelectInput(session, name, selected = values[[name]])
    else shiny::updateNumericInput(session, name, value = values[[name]])
  }
  invisible(values)
}

apply_study_inputs <- function(session, values) {
  values <- validate_study_inputs(values)
  for (name in names(values)) {
    if (name == "study_design") shiny::updateSelectInput(session, name, selected = values[[name]])
    else if (name == "consent_fraction") shiny::updateSliderInput(session, name, value = values[[name]])
    else if (is.numeric(values[[name]])) shiny::updateNumericInput(session, name, value = values[[name]])
    else shiny::updateTextAreaInput(session, name, value = values[[name]])
  }
  invisible(values)
}

read_study_plan <- function(text) {
  if (length(text) != 1 || !is.character(text) || nchar(text, type = "bytes") > 100000)
    stop("Choose a saved-work JSON file smaller than 100 KB.", call. = FALSE)
  x <- jsonlite::fromJSON(text, simplifyVector = FALSE)
  if (!is.list(x) || !identical(x$schema, "sample-size-study-plan") ||
      !is.numeric(x$version) || length(x$version) != 1 || x$version != 1)
    stop("This file is not a supported sample size sample size calculation report.", call. = FALSE)
  list(inputs = validate_lab_inputs(x$inputs), study = validate_study_inputs(x$study),
       activity = if (is.character(x$activity) && length(x$activity) == 1) x$activity else "")
}

lab_state_url <- function(values) {
  values <- validate_lab_inputs(values)
  paste0("../power_explorer/?state=", utils::URLencode(
    jsonlite::toJSON(values, auto_unbox = TRUE, digits = 16), reserved = TRUE))
}

activity_download_button <- function(...) {
  button <- shiny::downloadButton(...)
  button$attribs$download <- NULL
  button$attribs$target <- "_self"
  button
}

activity_report_downloads <- function(inputId) {
  pdf <- activity_download_button(inputId, "Download report (PDF)", class = "btn-primary")
  pdf$attribs[["data-report-format"]] <- "pdf"
  shiny::tags$div(class = "report-downloads", pdf,
    shiny::tags$button(id = paste0(inputId, "_word"), type = "button", class = "btn btn-default",
      `data-report-for` = inputId, `data-report-format` = "docx", "Download editable report (Word)"))
}

activity_download_script <- function() r"---(document.addEventListener('click', async function(event) {
  const button = event.target.closest('a.shiny-download-link,button[data-report-for]');
  if (!button) return;
  const link = button.dataset.reportFor ? document.getElementById(button.dataset.reportFor) : button;
  event.preventDefault(); event.stopImmediatePropagation();
  const status = document.getElementById('download-status');
  const report = text => { if (status) status.textContent = text; };
  if (!link.href || !link.href.includes('/download/')) { report('Run the activity before downloading.'); return; }
  if (button.getAttribute('aria-busy') === 'true') return;
  button.setAttribute('aria-busy', 'true'); report('Preparing download...');
  try {
    const response = await fetch(link.href);
    if (!response.ok) throw new Error('The file could not be generated.');
    const match = (response.headers.get('Content-Disposition') || '').match(/filename="([^"]+)"/i);
    if (!match) throw new Error('The response did not contain a file.');
    if (button.dataset.reportFormat) {
      const name = await ReportExports.download(await response.text(), button.dataset.reportFormat, match[1]);
      report('Report downloaded: ' + name);
      return;
    }
    const url = URL.createObjectURL(await response.blob());
    const save = document.createElement('a'); save.href = url; save.download = match[1];
    document.body.appendChild(save); save.click(); save.remove();
    setTimeout(function() { URL.revokeObjectURL(url); }, 60000);
    report('Download prepared: ' + match[1]);
  } catch (error) { report('Download failed. ' + error.message + ' Please try again.'); }
  finally { button.removeAttribute('aria-busy'); }
}, true);)---"

# Exported Shinylive apps have nested frames. Listen on accessible same-origin
# ancestors as well as the app frame, and read the nearest activity/state URL.
percent_slider <- function(inputId, label, min, max, value, step = .01, suffix = "%") {
  shiny::tags$div(class = "percentage-slider", `data-suffix` = suffix, shiny::sliderInput(inputId, label,
    min = min, max = max, value = value, step = step))
}

percentage_display_script <- function() r"---((function () {
  function format(value) { return (Math.round(Number(value) * 10000) / 100).toLocaleString('en', {maximumFractionDigits:2}); }
  function update() {
    if (!window.jQuery) return;
    document.querySelectorAll('.percentage-slider input.js-range-slider').forEach(function (input) {
      var slider = jQuery(input).data('ionRangeSlider');
      if (!slider || slider.options.prettify === format) return;
      slider.update({prettify_enabled:true, prettify:format, postfix:input.closest('.percentage-slider').dataset.suffix});
    });
  }
  document.addEventListener('DOMContentLoaded', update);
  if (window.jQuery) jQuery(document).on('shiny:connected shiny:bound shiny:message', function () { setTimeout(update, 50); });
  var observer = new MutationObserver(function () { setTimeout(update, 0); });
  observer.observe(document.documentElement, {childList:true, subtree:true});
  setTimeout(update, 100);
})();)---"

activity_bridge_script <- function(app = "power_explorer") {
  code <- r"---((function() {
  const app = '__APP__';
  window.SampleSizeApp=app;
  const typography=document.createElement('style');
  typography.id='teaching-typography';
  typography.textContent="\n/* Normal-weight content; headings and disclosure titles keep their hierarchy. */\nbody :where(p, li, td, th, label, button, a, span, strong, b, code, pre, input, textarea, select) { font-weight: 400 !important; }\nbody :where(h1,h2,h3,h4,h5,h6,summary,legend) :where(a,span,strong,b,code) { font-weight: inherit !important; }\n.reference-preview > strong { font-weight: 600 !important; }\n";
  typography.textContent += '\n.irs-single,.irs-from,.irs-to{background:#205b89!important;color:#fff!important}.help-block{color:#555}a{color:#17547b}p a,.help-block a,label a{text-decoration:underline} :focus-visible{outline:3px solid #a45115;outline-offset:3px} pre{white-space:pre-wrap;overflow-wrap:anywhere}';
  document.documentElement.lang='en';
  document.head.append(typography);
  typography.textContent += '\nsummary{display:list-item}summary::marker{color:#3263a0}.form-control,.btn{font-size:inherit}';
  typography.textContent += '\nbody{font-size:17px;line-height:1.55}p{max-width:72ch}details.activity-details,details.activity-help{margin:1rem 0;border-top:1px solid #c4d2df;padding:.25rem .5rem}summary{cursor:pointer;min-height:44px;padding:.6rem .2rem;font-weight:600}details p{margin:.65rem 0}button,.btn{min-height:44px;white-space:normal}input,select,textarea{max-width:100%}.calculation-result{padding:1rem;background:#e3effa;border-left:4px solid #3263a0;margin:1rem 0}.calculation-result p{margin:.3rem 0}.guided .app-intro,.guided .activity-description,.guided .activity-picker,.guided .activity-context,.guided .app-title{display:none}.well{background:#f6f8fa}.activity-question{padding:1rem 0;border-top:1px solid #c4d2df} .activity-question p{margin:.5rem 0}';
  const frames = [];
  let current = window, context = null, origin = null, siteRoot = null;
  while (current) {
    try {
      const url = new URL(current.location.href);
      if (/^https?:$/.test(url.protocol)) {
        if (origin && url.origin !== origin) break;
        origin = url.origin;
        if (url.searchParams.get('guided') === '1') document.documentElement.classList.add('guided');
        if (!context && (url.searchParams.has('activity') || url.searchParams.has('state') ||
          new URLSearchParams(url.hash.slice(1)).has('state'))) context = url;
        if (!siteRoot && new RegExp('/' + app + '/(?:index\\.html)?$').test(url.pathname)) siteRoot = new URL('../', url).href;
      }
      frames.push(current);
      if (current === current.parent) break;
      current = current.parent;
    } catch (_) { break; }
  }
  window.SampleSizeSiteRoot = siteRoot;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.container-fluid > h2')?.classList.add('app-title');
  });
  // Closed plots need to be measured again when their disclosure opens.
  document.addEventListener('toggle', event => {
    if (event.target.open) window.dispatchEvent(new Event('resize'));
  }, true);
  let connected = false, startupApplied = false;
  // Relative lesson/app links must use the public shell, not an inner webR URL.
  const resolveLinks = () => {
    document.querySelectorAll('a[href]').forEach(link => {
      const href = (link.getAttribute('href') || '').trim();
      if (!href || href === '#' || /^(?:javascript:|mailto:|tel:|data:|blob:)/i.test(href)) return;
      if (link.hasAttribute('download') || link.getAttribute('role') === 'button' ||
          link.matches('.shiny-download-link, .shiny-tab-input, .action-button, [data-toggle], [data-bs-toggle]')) return;
      if (siteRoot && href.startsWith('../')) link.href = new URL(href.slice(3), siteRoot).href;
      link.setAttribute('target', '_blank');
      const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
      rel.add('noopener'); link.setAttribute('rel', [...rel].join(' '));
    });
  };
  new MutationObserver(resolveLinks).observe(document.documentElement, {childList: true, subtree: true});
  resolveLinks();
  const send = (payload) => { if (origin) window.top.postMessage(Object.assign({app}, payload), origin); };
  const apply = (payload) => {
    if (!connected || !window.Shiny) return;
    if (payload.type === 'sample-size:activity' && typeof payload.activity === 'string') {
      window.dispatchEvent(new CustomEvent('sample-size:activity-context', {detail: payload}));
      Shiny.setInputValue('activity_request', {activity: payload.activity, reset: payload.reset === true, nonce: Date.now()}, {priority: 'event'});
    } else if (payload.type === 'sample-size:state' && payload.state && typeof payload.state === 'object') {
      Shiny.setInputValue('state_request', {state: payload.state, nonce: Date.now()}, {priority: 'event'});
    }
  };
  const receive = (event) => {
    if (!origin || event.origin !== origin || event.source !== window.top) return;
    const payload = event.data;
    if (!payload || (payload.app && payload.app !== app)) return;
    apply(payload);
  };
  frames.forEach(frame => frame.addEventListener('message', receive));
  $(document).on('shiny:connected', function() {
    connected = true;
    if (!startupApplied && context) {
      startupApplied = true;
      const state = new URLSearchParams(context.hash.slice(1)).get('state') || context.searchParams.get('state');
      if (state) {
        try { apply({type: 'sample-size:state', state: JSON.parse(state)}); }
        catch (_) { Shiny.setInputValue('bridge_error', 'The linked study inputs could not be read.', {priority: 'event'}); }
      } else apply({type: 'sample-size:activity', activity: context.searchParams.get('activity')});
    }
    send({type: 'sample-size:ready'});
  });
  $(document).on('shiny:disconnected', function() { connected = false; });
  Shiny.addCustomMessageHandler('sample-size-state', function(state) { send({type: 'sample-size:state', state}); });
})();)---"
  paste(activity_guidance_script(), percentage_display_script(), sub("__APP__", app, code, fixed = TRUE))
}
