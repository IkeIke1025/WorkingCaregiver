/**
 * Business Carer Support Site Main Script
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const siteNavigation = document.querySelector('.main-navigation');

    if (menuToggle && siteNavigation) {
        menuToggle.addEventListener('click', function() {
            siteNavigation.classList.toggle('toggled');
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // 2. Auto-generate Table of Contents (TOC)
    const articleContent = document.querySelector('.entry-content');
    const tocList = document.querySelector('.toc-list');
    
    if (articleContent && tocList) {
        // Get all h2 and h3 headings inside the article body
        const headings = articleContent.querySelectorAll('h2, h3');
        
        if (headings.length > 0) {
            headings.forEach(function(heading, index) {
                // Ensure heading has an ID so we can link to it
                if (!heading.id) {
                    heading.id = 'heading-' + index;
                }
                
                // Create list item
                const li = document.createElement('li');
                
                // Assign class based on heading level (h2 -> toc-h2, h3 -> toc-h3)
                li.className = 'toc-' + heading.tagName.toLowerCase();
                
                // Create anchor link
                const anchor = document.createElement('a');
                anchor.href = '#' + heading.id;
                anchor.textContent = heading.textContent;
                
                // Add smooth scroll behavior
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href').substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        // Account for fixed header in offset calculations
                        const headerOffset = 80;
                        const elementPosition = targetElement.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: "smooth"
                        });
                        
                        // Optionally update URL without jumping
                        history.pushState(null, null, '#' + targetId);
                    }
                });
                
                li.appendChild(anchor);
                tocList.appendChild(li);
            });
        } else {
            // Hide TOC block if no headings found
            document.querySelector('.table-of-contents').style.display = 'none';
        }
    }
});
