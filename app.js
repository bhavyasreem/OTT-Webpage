document.addEventListener('DOMContentLoaded', () => {

    // --- SELECT CORE ELEMENTS ---
    const header = document.getElementById('mainHeader');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const profileMenu = document.getElementById('profileMenu');
    const profileBtn = document.getElementById('profileBtn');
    
    // --- STICKY NAVIGATION SCROLL EFFECTS ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- MOBILE MENU COLLAPSE ---
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            header.classList.toggle('menu-open');
            // Toggle hamburger icon between bars and times (close)
            const icon = menuToggle.querySelector('i');
            if (header.classList.contains('menu-open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // --- PROFILE DROPDOWN MENU ---
    if (profileBtn && profileMenu) {
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            profileMenu.classList.toggle('active');
        });

        // Close dropdown when clicking anywhere else
        document.addEventListener('click', (e) => {
            if (!profileMenu.contains(e.target)) {
                profileMenu.classList.remove('active');
            }
        });
    }

    // --- FAQ ACCORDION CODE ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question && answer) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Collapse all other items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                });

                // Toggle selected item
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        }
    });

    // --- BILLING TOGGLE & PLAN PRICING CALCULATION ---
    const billingMonthly = document.getElementById('billingMonthly');
    const billingYearly = document.getElementById('billingYearly');
    
    const priceBasic = document.getElementById('priceBasic');
    const priceStandard = document.getElementById('priceStandard');
    const pricePremium = document.getElementById('pricePremium');
    
    const periodBasic = document.getElementById('periodBasic');
    const periodStandard = document.getElementById('periodStandard');
    const periodPremium = document.getElementById('periodPremium');

    if (billingMonthly && billingYearly) {
        billingMonthly.addEventListener('click', () => {
            billingMonthly.classList.add('active');
            billingYearly.classList.remove('active');
            
            // Set monthly prices
            priceBasic.textContent = "$7.99";
            priceStandard.textContent = "$12.99";
            pricePremium.textContent = "$16.99";
            
            periodBasic.textContent = "/mo";
            periodStandard.textContent = "/mo";
            periodPremium.textContent = "/mo";
        });

        billingYearly.addEventListener('click', () => {
            billingYearly.classList.add('active');
            billingMonthly.classList.remove('active');
            
            // Set yearly prices (with 20% discount calculation)
            priceBasic.textContent = "$76.70";
            priceStandard.textContent = "$124.70";
            pricePremium.textContent = "$163.10";
            
            periodBasic.textContent = "/yr";
            periodStandard.textContent = "/yr";
            periodPremium.textContent = "/yr";
        });
    }

    // Alert for selected plan
    const selectPlanBtns = document.querySelectorAll('.select-plan-btn');
    selectPlanBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const planName = btn.getAttribute('data-plan');
            alert(`Great choice! You have selected the AetherStream ${planName} Plan. Proceeding to checkout mockup.`);
        });
    });

    // --- DYNAMIC SEARCH & FILTER SYSTEM ---
    const searchContainer = document.getElementById('searchContainer');
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const popularMoviesGrid = document.getElementById('popularMoviesGrid');
    const noResults = document.getElementById('noResults');

    if (searchBtn && searchContainer && searchInput) {
        searchBtn.addEventListener('click', (e) => {
            // If active and search is empty, collapse it
            if (searchContainer.classList.contains('active') && searchInput.value.trim() === '') {
                searchContainer.classList.remove('active');
            } else {
                searchContainer.classList.add('active');
                searchInput.focus();
            }
        });

        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase().trim();
            const cards = popularMoviesGrid.querySelectorAll('.movie-card');
            let matchCount = 0;

            cards.forEach(card => {
                const title = card.getAttribute('data-title').toLowerCase();
                if (title.includes(query)) {
                    card.style.display = 'block';
                    matchCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Show or hide "No Results" message
            if (matchCount === 0) {
                noResults.style.display = 'block';
            } else {
                noResults.style.display = 'none';
            }
        });
    }

    // --- WATCHLIST (MY LIST) SYSTEM ---
    let watchlist = [];

    // Load from local storage if exists
    try {
        const stored = localStorage.getItem('aetherstream_watchlist');
        if (stored) {
            watchlist = JSON.parse(stored);
        }
    } catch(e) {
        console.error("Local storage access failed: ", e);
    }

    const watchlistCount = document.getElementById('watchlistCount');
    const watchlistSection = document.getElementById('watchlist-section');
    const watchlistGrid = document.getElementById('watchlistGrid');
    const emptyWatchlist = document.getElementById('emptyWatchlist');

    function updateWatchlistUI() {
        // Update badge counts
        if (watchlistCount) {
            watchlistCount.textContent = watchlist.length;
        }

        // Manage Watchlist Section Visibility
        if (watchlist.length > 0) {
            watchlistSection.style.display = 'block';
            emptyWatchlist.style.display = 'none';
        } else {
            // Keep section visible if user scrolled to it, but show empty placeholder
            emptyWatchlist.style.display = 'block';
        }

        // Render cards inside watchlist grid
        if (watchlistGrid) {
            watchlistGrid.innerHTML = '';
            
            watchlist.forEach(item => {
                const card = document.createElement('div');
                card.className = 'movie-card';
                card.innerHTML = `
                    <div class="card-img-wrapper">
                        <img src="${item.img}" alt="${item.title}">
                        <div class="card-overlay">
                            <div class="card-actions">
                                <button class="btn-icon-only btn-play-card watch-trailer-btn" data-title="${item.title}" data-video="https://assets.mixkit.co/videos/preview/mixkit-nebula-in-outer-space-41718-large.mp4">
                                    <i class="fa-solid fa-play"></i>
                                </button>
                                <button class="btn-icon-only remove-watchlist-btn" data-id="${item.id}">
                                    <i class="fa-solid fa-check" style="color: var(--secondary-color);"></i>
                                </button>
                            </div>
                            <h3 class="card-title">${item.title}</h3>
                            <div class="card-info">
                                <span class="rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
                                <span>${item.year}</span>
                            </div>
                        </div>
                    </div>
                `;
                watchlistGrid.appendChild(card);
            });

            // Re-bind click event to watch now buttons in newly created cards
            bindTrailerModalTriggers();
            
            // Bind click event to remove buttons
            const removeBtns = watchlistGrid.querySelectorAll('.remove-watchlist-btn');
            removeBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const itemId = btn.getAttribute('data-id');
                    removeFromWatchlist(itemId);
                });
            });
        }

        // Sync buttons on the page with watchlist content
        syncWatchlistButtonStates();
    }

    function addToWatchlist(item) {
        if (!watchlist.some(w => w.id === item.id)) {
            watchlist.push(item);
            saveWatchlist();
            updateWatchlistUI();
        }
    }

    function removeFromWatchlist(id) {
        watchlist = watchlist.filter(w => w.id !== id);
        saveWatchlist();
        updateWatchlistUI();
    }

    function saveWatchlist() {
        try {
            localStorage.setItem('aetherstream_watchlist', JSON.stringify(watchlist));
        } catch(e) {
            console.error("Local storage save failed: ", e);
        }
    }

    function syncWatchlistButtonStates() {
        const addBtns = document.querySelectorAll('.add-watchlist-btn');
        addBtns.forEach(btn => {
            const id = btn.getAttribute('data-id');
            const icon = btn.querySelector('i');
            
            // Check if item in watchlist
            const isInList = watchlist.some(w => w.id === id);
            
            if (isInList) {
                btn.classList.add('active');
                if (icon) {
                    icon.className = 'fa-solid fa-check';
                    icon.style.color = 'var(--secondary-color)';
                }
                // Check if it's the hero button or card button to update text
                if (btn.classList.contains('btn-secondary')) {
                    btn.innerHTML = `<i class="fa-solid fa-check" style="color: var(--secondary-color); margin-right: 8px;"></i> In Watchlist`;
                }
            } else {
                btn.classList.remove('active');
                if (icon) {
                    icon.className = 'fa-solid fa-plus';
                    icon.style.color = 'inherit';
                }
                if (btn.classList.contains('btn-secondary')) {
                    btn.innerHTML = `<i class="fa-solid fa-plus" style="margin-right: 8px;"></i> Add to Watchlist`;
                }
            }
        });
    }

    // Set up click handlers on Add Watchlist buttons
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-watchlist-btn');
        if (btn) {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            const title = btn.getAttribute('data-title');
            const img = btn.getAttribute('data-img');
            const rating = btn.getAttribute('data-rating');
            const year = btn.getAttribute('data-year');

            const isInList = watchlist.some(w => w.id === id);
            if (isInList) {
                removeFromWatchlist(id);
            } else {
                addToWatchlist({ id, title, img, rating, year });
            }
        }
    });

    // --- VIDEO TRAILER POPUP MODAL ---
    const trailerModal = document.getElementById('trailerModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalVideo = document.getElementById('modalVideo');
    const modalVideoTitle = document.getElementById('modalVideoTitle');
    
    // Video Controls elements
    const videoPlayPauseBtn = document.getElementById('videoPlayPauseBtn');
    const videoProgressSlider = document.getElementById('videoProgressSlider');
    const videoProgressFill = document.getElementById('videoProgressFill');
    const videoCurrentTime = document.getElementById('videoCurrentTime');
    const videoDuration = document.getElementById('videoDuration');
    const videoMuteBtn = document.getElementById('videoMuteBtn');
    const videoVolumeSlider = document.getElementById('videoVolumeSlider');
    const videoVolumeFill = document.getElementById('videoVolumeFill');
    const videoFullscreenBtn = document.getElementById('videoFullscreenBtn');

    function bindTrailerModalTriggers() {
        const playBtns = document.querySelectorAll('.watch-trailer-btn');
        playBtns.forEach(btn => {
            // Avoid duplicate binding
            btn.removeEventListener('click', handlePlayClick);
            btn.addEventListener('click', handlePlayClick);
        });
    }

    function handlePlayClick(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const title = this.getAttribute('data-title');
        const videoSrc = this.getAttribute('data-video');
        
        if (modalVideoTitle) {
            modalVideoTitle.textContent = title;
        }
        
        if (modalVideo) {
            // Find source tag inside video
            let source = modalVideo.querySelector('source');
            if (source) {
                source.setAttribute('src', videoSrc);
            } else {
                modalVideo.src = videoSrc;
            }
            
            modalVideo.load();
            
            // Play video
            modalVideo.play().then(() => {
                if (videoPlayPauseBtn) {
                    videoPlayPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                }
            }).catch(error => {
                console.log("Auto playback prevented: ", error);
                // Fallback: update icon state
                if (videoPlayPauseBtn) {
                    videoPlayPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                }
            });
        }
        
        if (trailerModal) {
            trailerModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        }
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (trailerModal) {
        trailerModal.addEventListener('click', (e) => {
            if (e.target === trailerModal) {
                closeModal();
            }
        });
    }

    function closeModal() {
        if (trailerModal) {
            trailerModal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Unlock background scroll
        }
        if (modalVideo) {
            modalVideo.pause();
            modalVideo.currentTime = 0;
        }
    }

    // --- INTEGRATED VIDEO PLAYER PLAYER CONTROL SYSTEM ---
    if (modalVideo) {
        // Toggle Play/Pause
        if (videoPlayPauseBtn) {
            videoPlayPauseBtn.addEventListener('click', () => {
                if (modalVideo.paused) {
                    modalVideo.play();
                    videoPlayPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                } else {
                    modalVideo.pause();
                    videoPlayPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                }
            });
        }

        // Time updates & track updates
        modalVideo.addEventListener('timeupdate', () => {
            const current = modalVideo.currentTime;
            const duration = modalVideo.duration || 150; // Fallback to 2.5 min
            const pct = (current / duration) * 100;
            
            if (videoProgressFill) {
                videoProgressFill.style.width = pct + '%';
            }
            
            if (videoCurrentTime) {
                videoCurrentTime.textContent = formatTime(current);
            }
            
            if (videoDuration && modalVideo.duration) {
                videoDuration.textContent = formatTime(modalVideo.duration);
            }
        });

        // Click on Progress Bar to seek
        if (videoProgressSlider) {
            videoProgressSlider.addEventListener('click', (e) => {
                const rect = videoProgressSlider.getBoundingClientRect();
                const clickPosition = (e.clientX - rect.left) / rect.width;
                const duration = modalVideo.duration || 150;
                
                modalVideo.currentTime = clickPosition * duration;
            });
        }

        // Volume / Mute trigger
        if (videoMuteBtn) {
            videoMuteBtn.addEventListener('click', () => {
                if (modalVideo.muted) {
                    modalVideo.muted = false;
                    videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                    if (videoVolumeFill) videoVolumeFill.style.width = (modalVideo.volume * 100) + '%';
                } else {
                    modalVideo.muted = true;
                    videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
                    if (videoVolumeFill) videoVolumeFill.style.width = '0%';
                }
            });
        }

        // Click volume slider to adjust
        if (videoVolumeSlider) {
            videoVolumeSlider.addEventListener('click', (e) => {
                const rect = videoVolumeSlider.getBoundingClientRect();
                const volumeLevel = (e.clientX - rect.left) / rect.width;
                
                // Keep level within boundaries
                const vol = Math.max(0, Math.min(1, volumeLevel));
                modalVideo.volume = vol;
                modalVideo.muted = false;
                
                if (videoVolumeFill) {
                    videoVolumeFill.style.width = (vol * 100) + '%';
                }
                
                if (videoMuteBtn) {
                    if (vol === 0) {
                        videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
                    } else if (vol < 0.5) {
                        videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
                    } else {
                        videoMuteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                    }
                }
            });
        }

        // Fullscreen Toggle
        if (videoFullscreenBtn) {
            videoFullscreenBtn.addEventListener('click', () => {
                if (!document.fullscreenElement) {
                    if (modalVideo.requestFullscreen) {
                        modalVideo.requestFullscreen();
                    } else if (modalVideo.webkitRequestFullscreen) { /* Safari */
                        modalVideo.webkitRequestFullscreen();
                    } else if (modalVideo.msRequestFullscreen) { /* IE11 */
                        modalVideo.msRequestFullscreen();
                    }
                } else {
                    document.exitFullscreen();
                }
            });
        }
    }

    // Formatter utility: converts seconds to MM:SS
    function formatTime(seconds) {
        if (isNaN(seconds)) return "00:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    // --- INITIALIZATION ---
    bindTrailerModalTriggers();
    updateWatchlistUI();
});
