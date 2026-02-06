// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
$(document).ready(function () {
    $('#calculate-btn').click(function () {
        var hours = $('#hours').val();
        var rate = 25;

        // Validation - check if empty or not a positive number
        if (hours === '' || isNaN(hours) || parseFloat(hours) <= 0) {
            $('#error-message').show();
            $('#total').val('');
            return;
        }

        // Hide error message if valid
        $('#error-message').hide();

        // Calculate total
        var total = parseFloat(hours) * rate;

        // Display the total formatted as currency
        $('#total').val('$' + total.toFixed(2));
    });

    // Hide error message when user starts typing
    $('#hours').on('input', function () {
        $('#error-message').hide();
    });
});