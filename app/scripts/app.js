(function (document) {
    'use strict';

    var app = document.querySelector('#app');
    app.appName = 'Terra Mystica lobby';
    app.revealOnClick = true;

    // Translations are registered by the HTML imports, so read them once they are ready.
    function applyTranslations() {
        app.appDescription = i18n.t('app.description');
        app.revealLabel = i18n.t('settings.revealOnClick');
        app.fireIceLabel = i18n.t('settings.fireIce');
        app.fanFactionsLabel = i18n.t('settings.fanFactions');
    }

    if (document.readyState === 'complete') {
        applyTranslations();
    } else {
        window.addEventListener('load', applyTranslations);
    }
    app.addEventListener('template-bound', applyTranslations);
    app.playersNum = 3;
    app.onDownloadNewVersion = function () {
        setTimeout(function () {
            window.location.reload();
        }, 400);
    };

    function waitForTemplateBound() {
        var templateBound = Q.defer();

        app.addEventListener('template-bound', function() {
            templateBound.resolve();
        });

        return templateBound.promise;
    }

    function waitForUpdateReady() {
        var updateReady = Q.defer();

        if (window.applicationCache) {
            window.applicationCache.addEventListener('updateready', function () {
                if (window.applicationCache.status === window.applicationCache.UPDATEREADY) {
                    updateReady.resolve();
                } else {
                    updateReady.reject();
                }
            }, false);
        } else {
            updateReady.reject();
        }

        return updateReady.promise;
    }

    Q.all([waitForTemplateBound(), waitForUpdateReady()])
        .then(function () {
            document.querySelector('#updatePopup').toggle();
        });

})(wrap(document));
