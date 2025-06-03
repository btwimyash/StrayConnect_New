document.addEventListener('DOMContentLoaded', function() {
    const tabsList = document.querySelector('.tabs_list ul');
    const tabItems = document.querySelectorAll('.tabs_list li');
    const tabContents = document.querySelectorAll('.tab_item');
    
    // Create mobile dropdown
    const tabSelect = document.createElement('select');
    tabSelect.className = 'tab_select';
    tabSelect.setAttribute('aria-label', 'Select tab content');
    
    // Add default option
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select section...';
    defaultOption.disabled = true;
    tabSelect.appendChild(defaultOption);
    
    // Add options to dropdown
    tabItems.forEach((tab, index) => {
        const option = document.createElement('option');
        option.value = tab.getAttribute('data-tc');
        option.textContent = tab.textContent;
        if(tab.classList.contains('active')) {
            option.selected = true;
        }
        tabSelect.appendChild(option);
    });
    
    // Insert dropdown after tabs list
    tabsList.parentNode.insertBefore(tabSelect, tabsList.nextSibling);
    
    // Function to switch tabs
    function switchTab(tabContentId) {
        // Remove active class from all tabs and hide contents
        tabItems.forEach(item => item.classList.remove('active'));
        tabContents.forEach(content => content.style.display = 'none');
        
        // Add active class to selected tab
        const selectedTab = document.querySelector(`[data-tc="${tabContentId}"]`);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }
        
        // Show selected content
        const selectedContent = document.querySelector(`.${tabContentId}`);
        if (selectedContent) {
            selectedContent.style.display = 'block';
        }
    }
    
    // Tab click event
    tabItems.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabContentId = this.getAttribute('data-tc');
            switchTab(tabContentId);
            tabSelect.value = tabContentId;
        });
    });
    
    // Dropdown change event
    tabSelect.addEventListener('change', function() {
        if (this.value) {
            switchTab(this.value);
        }
    });
    
    // Initialize first tab as active if none is active
    const activeTab = document.querySelector('.tabs_list li.active');
    if (activeTab) {
        switchTab(activeTab.getAttribute('data-tc'));
        tabSelect.value = activeTab.getAttribute('data-tc');
    } else {
        switchTab(tabItems[0].getAttribute('data-tc'));
        tabSelect.value = tabItems[0].getAttribute('data-tc');
    }
});