jQuery(document).ready(function(c){"use strict";var t,e,o,a,n,i,r,u,g,f,v,m,p,y=500,b=c("header").outerHeight(),C=c("#article-content").outerHeight(),x=".layout-post",H="#current-post-cover",O="#pagination a",P="#layout-cart, #layout-pure",j='<div class = "transition"><div class = "three-bounce1"> </div> <div class = "three-bounce2"> </div> <div class = "three-bounce3"> </div> </div> ';function q(t){c(".nav-container").toggleClass("is-visible",t)}
    var article = document.querySelector("#layout-post");
    var navigation = window.performance.getEntriesByType("navigation")[0];
    if (article && !window.location.hash && window.scrollY === 0 &&
        (!navigation || navigation.type === "navigate")) {
        // Open articles at the reading position without waiting for the header image.
        window.scrollTo(0, c("main").offset().top + 2);
    }

    requestAnimationFrame(function () {
        requestAnimationFrame(loadHeaderBackground);
    });

    c(".nav-trigger").on("click",function(t){t.preventDefault(),q(!0),c("body").addClass("body-fixed")}),c(".nav-close").on("click",function(t){t.preventDefault(),q(!1),c("body").removeClass("body-fixed")}),m=location.href,p=!1,c("#navigation-show a").each(function(){var t=c(this).attr("class");t=t.substr(10),-1<m.indexOf(t)&&""!=c(this).attr("href")?(c(this).addClass("active"),p=!0):c(this).removeClass("active")}),!p&&c("#layout-cart, #layout-pure").length&&c("#navigation-show a").eq(0).addClass("active"),g=c(u="#navigation-hide").outerHeight(),f=c(".article-title").outerHeight(),v=c(".article-meta").outerHeight(),c(window).scroll(function(){var t=c(window).scrollTop(),e=c(document).height(),o=c(window).height(),a=0;(100<(a=(a=c(x).length?(t-b)/(C+f+v+80-o)*100:t/(e-o)*100).toFixed(1))||a<0)&&(a=100),c("#progress-percentage h1").text(a+"%"),c("#progress-bar").attr("style","width: "+a+"%; display: block;"),(article?b:Math.max(b,500))<=t?(c(u).css({top:"0"}).show(),c(".nav-trigger").show()):(c(u).css({top:"-"+g+"px"}).hide(),c(".nav-trigger").hide()),b+300<=t?c("#navigation-hide p").show():c("#navigation-hide p").hide()}).trigger("scroll"),c(".switch-button").hide(),i=c("#totop"),r=c("#read-more"),i.hide(),c(window).scroll(function(){500<c(document).scrollTop()?c(i).stop().fadeTo(y,1):c(i).stop().fadeTo(y,0)}),c(i).click(function(){return c("html, body").animate({scrollTop:0},500),!1}),c(r).click(function(){return c("html, body").animate({scrollTop:c("main").offset().top+2},500),!1}),function(){if(-1!=window.location.pathname.indexOf("archive")){var o="",a="";c("#layout-archive-year  ul li").each(function(t){var e=c(this).find("em").attr("year");(e<o||""==o)&&(o=e,""==a&&(a=e),c(this).before("<h3 class='"+o+"'>"+o+"<em>("+c("[year='"+o+"']").length+"篇)</em></h3>")),c(this).attr("year",o)}),c("#layout-archive-year h3").each(function(){c("#layout-archive-year ul li[year='"+c(this).attr("class")+"'").wrapAll("<div year='"+c(this).attr("class")+"'></div>"),c("h3."+c(this).attr("class")).click(function(){c(this).toggleClass("title-bg").next().slideToggle(300)})}),c("#layout-archive-year ul div[year!='"+a+"']").hide(),c("h3."+a).addClass("title-bg")}}(),c("body").on("click",O,function(){return c(O).text(" ").append(j),c.ajax({type:"get",url:c(this).attr("href"),async:!0,timeout:1e4,error:function(t){},success:function(t){var e=c(t).find("#post"),o=c(t).find(O).attr("href");c(P).append(e.fadeIn(y).addClass("annie-animation-zoom")),c(O).empty().text(c(O).attr("data-title")),null!=o?c(O).attr("href",o):c("#pagination").html("<span>"+c(O).attr("data-status")+"</span>")},complete:function(){}}),!1}),o=".investment-title-1",a="on",c(n=".investment-content").each(function(){c(this).children().eq(0).show()}),c(o).each(function(){c(this).children().eq(0).addClass(a)}),c(o).children().click(function(){c(this).addClass(a).siblings().removeClass(a);var t=c(o).children().index(this);c(n).children().eq(t).show().siblings().hide()}),c(".tags a, .category a").click(function(){c("#TCP-title").text("查询结果"),c("#TCP-content").text("").append(j);var t=c(this).attr("href");return null!=t&&c.ajax({url:t,type:"get",async:!0,error:function(t){},success:function(t){c("#TCP-content").empty();var e=c(t).find(".layout-archive");c("#TCP-content").append(e.fadeIn(y).addClass("annie-animation-zoom")),c(".layout-archive").css({paddingTop:"0"}),c(".layout-archive i").css({marginTop:"5px",marginBottom:"30px"})},complete:function(){}}),!1}),zh_init(),yall({
        observeChanges: true,
        events: {error: function (event) {
            var cover = event.target.closest(".post-cover picture, .relate-post-cover picture");
            var webp = cover && cover.querySelector('source[type="image/webp"][srcset]');
            if (webp) webp.remove();
        }}
    }),c(".post-cover img, .relate-post-cover img").resizeToParent({parent:".post-cover, .relate-post-cover"});
    if (article) initializeArticleToc();
    if (window.matchMedia("(any-pointer: coarse)").matches) {
        preventLinkClicksAfterTouchDrag();
    } else {
        var scrollTargets = c("body, .highlight");
        var scrollbars = scrollTargets.niceScroll({cursorborder: "none", autohidemode: true});
        scrollTargets.resize(function () {
            setTimeout(function () { scrollbars.resize(); }, 2);
        });
    }
});

function preventLinkClicksAfterTouchDrag() {
    var dragThreshold = 8;
    var clickTimeout = 500;
    var protectedLinks = "main a[href], #navigation-show a[href], .nav-container a[href], .nav-trigger, #readtoc, #tocopen, #toc-shade";
    var touchStart = null;
    var dragged = false;
    var suppressClickUntil = 0;
    var touchListener = {capture: true, passive: true};

    document.addEventListener("touchstart", function (event) {
        if (event.touches.length === 1) {
            touchStart = event.touches[0];
            dragged = false;
            suppressClickUntil = 0;
        } else {
            dragged = true;
        }
    }, touchListener);

    function trackMovement(touch) {
        if (!touchStart || touch.identifier !== touchStart.identifier) return;
        var dx = touch.clientX - touchStart.clientX;
        var dy = touch.clientY - touchStart.clientY;
        if (dx * dx + dy * dy >= dragThreshold * dragThreshold) dragged = true;
    }

    document.addEventListener("touchmove", function (event) {
        trackMovement(event.changedTouches[0]);
    }, touchListener);

    function finishTouch(event) {
        trackMovement(event.changedTouches[0]);
        if (event.touches.length > 0) return;
        suppressClickUntil = dragged ? Date.now() + clickTimeout : 0;
        touchStart = null;
    }

    document.addEventListener("touchend", finishTouch, touchListener);
    document.addEventListener("touchcancel", finishTouch, touchListener);

    // Leave the browser in charge of scrolling. Cancel only the link click after a drag.
    document.addEventListener("click", function (event) {
        if (Date.now() >= suppressClickUntil || event.detail === 0) return;
        if (event.sourceCapabilities && !event.sourceCapabilities.firesTouchEvents) return;
        if (!(event.target instanceof Element) || !event.target.closest(protectedLinks)) return;

        event.preventDefault();
        event.stopImmediatePropagation();
        suppressClickUntil = 0;
    }, true);
}

function loadHeaderBackground() {
    var header = document.querySelector("header");
    var cover = document.getElementById("current-post-cover");
    var background = header.dataset.normalSrc;
    var candidates = header.dataset.normalSrcset;
    if (cover) {
        background = cover.dataset.scr;
        candidates = cover.dataset.coverSrcset;
    } else if (header.dataset.imgMode === "random") {
        var index = Math.floor(Math.random() * (Number(header.dataset.randomMax) - 1)) + 1;
        background = header.dataset.randomSrc + index + ".jpg";
        candidates = null;
    }
    if (!background) return;

    var image = new Image();
    var $navLinks = jQuery("#navigation-show a, #logo a");
    image.onload = function () {
        header.style.backgroundImage = 'url("' + (image.currentSrc || image.src) + '")';
        if (!window.Vibrant) return;

        var swatch = new Vibrant(image).swatches().Vibrant;
        var rgb = swatch && swatch.getRgb();
        var color = rgb && 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2] >= 192 ? "#000" : "#fff";
        jQuery(".motto, #read-more").add($navLinks).css("color", color);
        $navLinks.off(".headerBackground")
            .on("mouseenter.headerBackground", function () {
                jQuery(this).css("color", "darkgoldenrod");
            })
            .on("mouseleave.headerBackground", function () {
                jQuery(this).css("color", color);
            });
    };
    image.onerror = function () {
        // Removing the candidate list lets the browser retry using the original.
        image.removeAttribute("srcset");
    };
    if (new URL(background, window.location.href).origin !== window.location.origin) {
        image.crossOrigin = "anonymous";
    }
    if (cover) image.fetchPriority = "low";
    if (candidates) {
        image.sizes = "100vw";
        image.srcset = candidates;
    }
    image.src = background;
}

// Build the index from the article alone. Some older poetry collections use
// centered titles at the start of each blockquote instead of numbered headings.
function initializeArticleToc() {
    const content = document.getElementById("article-content");
    const bar = document.getElementById("navigation-hide");
    const selector = "h1,h2,h3,h4,h5,h6,blockquote > center:first-child";
    const headings = Array.from(content.querySelectorAll(selector)).filter(function (node) {
        const text = node.textContent.trim();
        return text && (!node.matches("center") || /^《[^》]+》$/.test(text));
    });
    if (!headings.length) return;

    const narrow = matchMedia("(max-width: 1024px)");
    const panel = document.createElement("nav");
    const toggle = document.createElement("button");
    const drawer = document.createElement("dialog");
    const icon = (path, name = "") => '<svg aria-hidden="true" class="' + name +
        '" viewBox="0 0 20 20"><path d="' + path + '"/></svg>';
    const list = icon("M2 4h1 M2 10h1 M2 16h1 M7 4h11 M7 10h11 M7 16h11");
    panel.id = "readtoc";
    panel.setAttribute("aria-label", "文章目录");
    panel.innerHTML = '<div class="toc-heading"><span class="toc-caption">' + list +
        '文章目录</span><button aria-label="收起目录">' +
        icon("M12.5 4l-6 6 6 6 M3 4v12", "collapse") +
        icon("M4 4l12 12 M16 4L4 16", "closeX") +
        '</button></div><div class="entries"></div>';
    drawer.id = "toc-shade";
    drawer.setAttribute("aria-label", "文章目录");
    toggle.id = "tocopen";
    toggle.innerHTML = list + "目录";
    toggle.setAttribute("aria-controls", panel.id);
    bar.classList.add("has-toc");
    bar.appendChild(toggle);
    document.body.appendChild(drawer);

    const title = bar.querySelector("p");
    const fullTitle = title.textContent;
    const entries = panel.querySelector(".entries");
    const targets = headings.map(function (heading, index) {
        // Keep both the original theme's #heading-N and the published chapter URLs.
        if (!heading.id) heading.id = "heading-" + index;
        const target = heading.querySelector("center") || heading;
        if (!target.id) target.id = "chapter-" + (index + 1);
        target.classList.add("toc-target");
        heading.classList.add("toc-target");
        const link = document.createElement("a");
        link.href = "#" + encodeURIComponent(target.id);
        link.textContent = heading.textContent.trim().replace(/^§\s*(.+)$/, "第$1节");
        link.addEventListener("click", function (event) {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            if (drawer.open) closePanel();
            target.scrollIntoView({block: "start"});
            history.replaceState(history.state, "", link.hash);
        });
        entries.appendChild(link);
        return target;
    });

    let expanded = false;
    let active = null;
    function track(force) {
        if (!expanded) return;
        const box = content.getBoundingClientRect();
        const reading = box.top < innerHeight && box.bottom > 80;
        if (!narrow.matches) panel.hidden = !expanded || !reading ||
            document.querySelector("main").getBoundingClientRect().top > 1;
        if (panel.hidden) return;

        let index = targets.length - 1;
        const line = Math.max(85, innerHeight * 0.28);
        while (index > 0 && targets[index].getBoundingClientRect().top > line) index--;
        const next = entries.children[index];
        if (active === next && !force) return;
        if (active) active.removeAttribute("aria-current");
        active = next;
        active.setAttribute("aria-current", "location");
        const top = active.offsetTop - entries.offsetTop;
        if (top < entries.scrollTop || top + active.offsetHeight > entries.scrollTop + entries.clientHeight) {
            entries.scrollTop = top - entries.clientHeight * 0.4;
        }
    }

    function setExpanded(value) {
        expanded = value;
        toggle.hidden = value;
        toggle.setAttribute("aria-expanded", String(value));
        panel.hidden = !value;
        if (narrow.matches && value) drawer.showModal();
        else if (drawer.open) drawer.close();
        document.documentElement.classList.toggle("toc-modal", drawer.open);
        track(true);
    }
    function closePanel() {
        setExpanded(false);
        toggle.focus({preventScroll: true});
    }
    function layout() {
        (narrow.matches ? drawer : document.body).appendChild(panel);
        title.textContent = narrow.matches ? document.querySelector(".article-title a").textContent : fullTitle;
        setExpanded(!narrow.matches);
    }
    toggle.addEventListener("click", function () {
        setExpanded(true);
        panel.querySelector("button").focus({preventScroll: true});
    });
    panel.querySelector("button").addEventListener("click", closePanel);
    drawer.addEventListener("click", function (event) {
        if (event.target === drawer) closePanel();
    });
    drawer.addEventListener("cancel", function (event) {
        event.preventDefault();
        closePanel();
    });
    panel.addEventListener("keydown", function (event) {
        if (!narrow.matches && event.key === "Escape") closePanel();
    });
    narrow.addEventListener("change", layout);
    layout();
    window.addEventListener("scroll", () => track(false), {passive: true});
    window.addEventListener("resize", () => track(true));
    // The browser may have tried to resolve a generated fragment before DOM ready.
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor && anchor.classList.contains("toc-target") && !window.scrollY) {
        anchor.scrollIntoView({block: "start"});
    }
}
