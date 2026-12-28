(function () {
    "use strict";

    function loadScript(url) {
        return new Promise(function (resolve, reject) {
            var script = document.createElement("script");
            script.src = url;
            script.onload = resolve;
            script.onerror = function () {
                reject(new Error("Could not load " + url));
            };
            document.head.appendChild(script);
        });
    }

    function loadStylesheet(url) {
        var stylesheet = document.createElement("link");
        stylesheet.rel = "stylesheet";
        stylesheet.href = url;
        document.head.appendChild(stylesheet);
    }

    function reportError(error) {
        console.warn(error.message);
    }

    // Let the browser paint the reading content before it requests optional services.
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            if (window.initializeBlogDate) {
                loadScript("https://widget.time.is/zh.js")
                    .then(window.initializeBlogDate)
                    .catch(reportError);
            }

            if (document.querySelector(".social-share")) {
                var shareUrl = "https://cdnjs.cloudflare.com/ajax/libs/social-share.js/1.0.16/";
                loadStylesheet(shareUrl + "css/share.min.css");
                loadScript(shareUrl + "js/social-share.min.js").catch(reportError);
            }
        });
    });
})();
