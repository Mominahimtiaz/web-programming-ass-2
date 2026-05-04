window.onload = function() {
    var buttons = document.querySelectorAll('[data-fact-target]');
    for (var i = 0; i < buttons.length; i++) {
        var btn = buttons[i];
        var targetId = btn.getAttribute('data-fact-target');
        var factDiv = document.getElementById(targetId);
        if (factDiv) {
            btn.factDiv = factDiv;
            btn.isVisible = false;
            btn.onclick = function() {
                if (this.isVisible) {
                    this.factDiv.style.display = 'none';
                    this.textContent = 'Show fun fact';
                    this.isVisible = false;
                } else {
                    this.factDiv.style.display = 'block';
                    this.textContent = 'Hide fun fact';
                    this.isVisible = true;
                }
            };
        }
    }
};