// Check if vibration API is supported
function checkVibrationSupport() {
    const statusElement = document.getElementById('status');
    
    if ('vibrate' in navigator) {
        statusElement.textContent = '✅ Vibration API is supported!';
        statusElement.style.color = 'green';
        return true;
    } else {
        statusElement.textContent = '❌ Vibration API is not supported on this device/browser';
        statusElement.style.color = 'red';
        document.getElementById('vibrate-btn').disabled = true;
        return false;
    }
}

// Simple vibration test
function testVibration() {
    if (checkVibrationSupport()) {
        try {
            navigator.vibrate(500);
            console.log('Vibrating for 500ms');
        } catch (error) {
            console.error('Vibration failed:', error);
        }
    }
}

// Pattern vibration (300ms ON, 150ms OFF, 300ms ON)
function vibratePattern() {
    if (checkVibrationSupport()) {
        try {
            navigator.vibrate([300, 150, 300]);
            console.log('Pattern vibration started');
        } catch (error) {
            console.error('Pattern vibration failed:', error);
        }
    }
}

// Stop all vibration
function stopVibration() {
    if (checkVibrationSupport()) {
        try {
            navigator.vibrate(0);
            console.log('Vibration stopped');
        } catch (error) {
            console.error('Stop vibration failed:', error);
        }
    }
}

// Check support when page loads
window.addEventListener('load', checkVibrationSupport);
