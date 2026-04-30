const app = {
    currentPage: 'home',
    currentItemId: null,
    pageHistory: [],
    filters: {
        type: '',
        location: '',
        category: '',
        status: '',
        time: '',
        search: ''
    },

    init() {
        initData();
        this.bindEvents();
        this.navigateTo('home');
        this.initDefaultTime();
        this.initFilterOptions();
    },

    bindEvents() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigateTo(page);
            });
        });

        document.querySelectorAll('.type-selector input[name="type"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                const isLost = e.target.value === 'lost';
                document.getElementById('label-location').innerHTML = isLost ? '丢失地点 <span class="required">*</span>' : '拾取地点 <span class="required">*</span>';
                document.getElementById('label-time').innerHTML = isLost ? '丢失时间 <span class="required">*</span>' : '拾取时间 <span class="required">*</span>';
            });
        });

        const publishForm = document.getElementById('publish-form');
        if (publishForm) {
            publishForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handlePublish(e.target);
            });
        }

        const filterElements = ['filter-type', 'filter-location', 'filter-category', 'filter-status', 'filter-time', 'filter-search'];
        filterElements.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change', () => this.applyFilters());
                el.addEventListener('input', () => this.applyFilters());
            }
        });

        const resetFilterBtn = document.getElementById('btn-reset-filter');
        if (resetFilterBtn) {
            resetFilterBtn.addEventListener('click', () => this.resetFilters());
        }

        const commentForm = document.getElementById('comment-form');
        if (commentForm) {
            commentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleComment(e.target);
            });
        }

        const imagePlaceholder = document.getElementById('image-placeholder');
        const imageInput = document.getElementById('image-input');
        if (imagePlaceholder && imageInput) {
            imagePlaceholder.addEventListener('click', () => {
                imageInput.click();
            });
            imageInput.addEventListener('change', (e) => {
                this.handleImageUpload(e.target);
            });
        }
    },

    navigateTo(page, data = null) {
        if (this.currentPage !== page) {
            this.pageHistory.push(this.currentPage);
        }
        this.currentPage = page;

        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });

        document.querySelectorAll('.page').forEach(p => {
            p.classList.toggle('active', p.id === `page-${page}`);
        });

        switch (page) {
            case 'home':
                this.renderHome();
                break;
            case 'list':
                this.renderList();
                break;
            case 'publish':
                this.resetForm();
                break;
            case 'detail':
                if (data && data.itemId) {
                    this.currentItemId = data.itemId;
                    this.renderDetail(data.itemId);
                }
                break;
        }
    },

    goBack() {
        if (this.pageHistory.length > 0) {
            const previousPage = this.pageHistory.pop();
            this.navigateTo(previousPage);
        } else {
            this.navigateTo('home');
        }
    },

    renderHome() {
        this.renderStats();
        this.renderHomeItems();
        this.renderHomeLocations();
        this.renderHomeComments();
    },

    renderStats() {
        const items = mockData.items;
        const stats = {
            lost: items.filter(i => i.status === 'pending').length,
            found: items.filter(i => i.status === 'completed').length,
            pending: items.filter(i => i.status === 'claiming').length,
            total: items.length
        };

        document.getElementById('stat-lost').textContent = stats.lost;
        document.getElementById('stat-found').textContent = stats.found;
        document.getElementById('stat-pending').textContent = stats.pending;
        document.getElementById('stat-total').textContent = stats.total;
    },

    renderHomeItems() {
        const container = document.getElementById('home-items');
        const items = [...mockData.items]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 4);

        container.innerHTML = items.map(item => this.renderItemCard(item)).join('');

        container.querySelectorAll('.item-card').forEach(card => {
            card.addEventListener('click', () => {
                const itemId = parseInt(card.dataset.itemId);
                this.navigateTo('detail', { itemId });
            });
        });
    },

    renderHomeLocations() {
        const container = document.getElementById('home-locations');
        const locations = mockData.locations.filter(loc => loc.count > 0).slice(0, 6);

        container.innerHTML = locations.map(loc => `
            <div class="location-card" data-location="${loc.name}">
                <div class="location-icon">
                    ${this.getLocationIcon(loc.name)}
                </div>
                <div class="location-info">
                    <span class="location-name">${loc.name}</span>
                    <span class="location-count">${loc.count}条信息</span>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.location-card').forEach(card => {
            card.addEventListener('click', () => {
                const location = card.dataset.location;
                this.filters.location = location;
                this.navigateTo('list');
                setTimeout(() => {
                    document.getElementById('filter-location').value = location;
                    this.applyFilters();
                }, 100);
            });
        });
    },

    renderHomeComments() {
        const container = document.getElementById('home-comments');
        const comments = [...mockData.comments]
            .sort((a, b) => new Date(b.time) - new Date(a.time))
            .slice(0, 4);

        if (comments.length === 0) {
            container.innerHTML = '<p class="empty-description" style="text-align: center; padding: 1rem;">暂无留言</p>';
            return;
        }

        container.innerHTML = comments.map(comment => {
            const item = mockData.items.find(i => i.id === comment.itemId);
            return `
                <div class="comment-item" data-item-id="${comment.itemId}">
                    <div class="comment-header">
                        <div class="comment-author">
                            <div class="comment-avatar">${getAvatarChar(comment.name)}</div>
                            <span class="comment-name">${comment.name}</span>
                        </div>
                        <span class="comment-time">${formatTime(comment.time)}</span>
                    </div>
                    ${item ? `
                        <div class="comment-item-tag">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                                <line x1="7" y1="13" x2="11" y2="13"/>
                            </svg>
                            关于「${item.title}」
                        </div>
                    ` : ''}
                    <p class="comment-content">${comment.content}</p>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.comment-item').forEach(item => {
            item.addEventListener('click', () => {
                const itemId = parseInt(item.dataset.itemId);
                this.navigateTo('detail', { itemId });
            });
        });
    },

    initFilterOptions() {
        const locationSelect = document.getElementById('filter-location');
        const categorySelect = document.getElementById('filter-category');

        if (locationSelect) {
            const locations = mockData.locations.filter(loc => loc.count > 0);
            locationSelect.innerHTML = '<option value="">全部地点</option>' +
                locations.map(loc => `<option value="${loc.name}">${loc.name}</option>`).join('');
        }

        if (categorySelect) {
            const categories = mockData.categories.filter(cat => cat.count > 0);
            categorySelect.innerHTML = '<option value="">全部物品</option>' +
                categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('');
        }
    },

    applyFilters() {
        this.filters.type = document.getElementById('filter-type').value;
        this.filters.location = document.getElementById('filter-location').value;
        this.filters.category = document.getElementById('filter-category').value;
        this.filters.status = document.getElementById('filter-status').value;
        this.filters.time = document.getElementById('filter-time').value;
        this.filters.search = document.getElementById('filter-search').value.toLowerCase();

        this.renderList();
    },

    resetFilters() {
        this.filters = {
            type: '',
            location: '',
            category: '',
            status: '',
            time: '',
            search: ''
        };

        document.getElementById('filter-type').value = '';
        document.getElementById('filter-location').value = '';
        document.getElementById('filter-category').value = '';
        document.getElementById('filter-status').value = '';
        document.getElementById('filter-time').value = '';
        document.getElementById('filter-search').value = '';

        this.renderList();
    },

    filterItems() {
        const now = new Date();
        return mockData.items.filter(item => {
            if (this.filters.type && item.type !== this.filters.type) return false;
            if (this.filters.location && item.location !== this.filters.location) return false;
            if (this.filters.category && item.category !== this.filters.category) return false;
            if (this.filters.status && item.status !== this.filters.status) return false;

            if (this.filters.search) {
                const searchText = `${item.title} ${item.description} ${item.location} ${item.category}`.toLowerCase();
                if (!searchText.includes(this.filters.search)) return false;
            }

            if (this.filters.time) {
                const itemTime = new Date(item.createdAt);
                const diff = now - itemTime;
                switch (this.filters.time) {
                    case 'today':
                        if (diff > 86400000) return false;
                        break;
                    case 'week':
                        if (diff > 604800000) return false;
                        break;
                    case 'month':
                        if (diff > 2592000000) return false;
                        break;
                }
            }

            return true;
        }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    renderList() {
        const container = document.getElementById('list-items');
        const emptyState = document.getElementById('list-empty');
        const items = this.filterItems();

        if (items.length === 0) {
            container.style.display = 'none';
            emptyState.style.display = 'block';
        } else {
            container.style.display = 'grid';
            emptyState.style.display = 'none';

            container.innerHTML = items.map(item => this.renderItemCard(item)).join('');

            container.querySelectorAll('.item-card').forEach(card => {
                card.addEventListener('click', () => {
                    const itemId = parseInt(card.dataset.itemId);
                    this.navigateTo('detail', { itemId });
                });
            });
        }
    },

    getImageStyleClass(item) {
        if (typeof item.imageStyle === 'number') {
            return `style-${item.imageStyle % 6}`;
        }
        return `style-${item.id % 6}`;
    },

    getCategoryIcon(category) {
        const icons = {
            '电子设备': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>`,
            '证件卡片': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
            </svg>`,
            '钱包现金': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/>
                <line x1="18" y1="12" x2="18.01" y2="12"/>
            </svg>`,
            '钥匙配饰': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12.5" cy="8.5" r="3.5"/>
                <line x1="21" y1="17" x2="15" y2="11"/>
                <line x1="18.5" y1="14.5" x2="20" y2="16"/>
                <line x1="15" y1="17" x2="13" y2="19"/>
            </svg>`,
            '书籍文具': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>`,
            '衣物鞋帽': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <line x1="9" y1="22" x2="9" y2="16"/>
                <line x1="15" y1="22" x2="15" y2="16"/>
            </svg>`,
            '运动器材': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="12" r="10"/>
                <path d="M4.93 4.93c4.69-4.69 11.28-2.14 14.14 0"/>
                <path d="M4.93 19.07c4.69 4.69 11.28 2.14 14.14 0"/>
            </svg>`,
            '其他': `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>`
        };
        return icons[category] || icons['其他'];
    },

    renderItemCard(item) {
        const typeClass = item.type === 'lost' ? 'lost' : 'found';
        const typeText = typeLabels[item.type];
        const statusText = statusLabels[item.status];
        const imageStyleClass = this.getImageStyleClass(item);
        const categoryIcon = this.getCategoryIcon(item.category);

        return `
            <div class="item-card" data-item-id="${item.id}">
                <div class="item-image ${imageStyleClass}">
                    <div class="item-image-placeholder">
                        ${categoryIcon}
                        <span class="placeholder-text">${item.category}</span>
                    </div>
                    <div class="item-type-tag ${typeClass}">${typeText}</div>
                    <div class="item-status-badge ${item.status}">${statusText}</div>
                </div>
                <div class="item-content">
                    <h3 class="item-title">${item.title}</h3>
                    <div class="item-meta">
                        <div class="item-meta-item">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg>
                            ${item.location}
                        </div>
                    </div>
                    <div class="item-footer">
                        <span class="item-time">${formatTime(item.createdAt)}</span>
                        <div class="item-contact">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg>
                            查看详情
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderDetail(itemId) {
        const item = mockData.items.find(i => i.id === itemId);
        if (!item) {
            this.showToast('物品不存在', 'error');
            this.navigateTo('home');
            return;
        }

        const typeClass = item.type === 'lost' ? 'lost' : 'found';
        const typeText = typeLabels[item.type];
        const statusText = statusLabels[item.status];

        document.getElementById('detail-status-badge').className = `status-badge ${item.status}`;
        document.getElementById('detail-status-badge').textContent = statusText;

        document.getElementById('detail-type-tag').className = `detail-type-tag ${typeClass}`;
        document.getElementById('detail-type-tag').textContent = typeText;

        document.getElementById('detail-title').textContent = item.title;
        document.getElementById('detail-location').textContent = item.location + (item.locationDetail ? ` (${item.locationDetail})` : '');
        document.getElementById('detail-time').textContent = formatDateTime(item.time);
        document.getElementById('detail-category').textContent = item.category;
        document.getElementById('detail-description-text').textContent = item.description || '暂无详细描述';

        document.getElementById('detail-phone').textContent = item.contactPhone;

        const wechatCard = document.getElementById('detail-wechat-card');
        if (item.contactWechat) {
            wechatCard.style.display = 'flex';
            document.getElementById('detail-wechat').textContent = item.contactWechat;
        } else {
            wechatCard.style.display = 'none';
        }

        this.renderDetailActions(item);
        this.renderStatusTimeline(item);
        this.renderDetailComments(item);
    },

    renderDetailActions(item) {
        const container = document.getElementById('detail-actions');
        let html = '';

        if (item.status === 'pending') {
            if (item.type === 'found') {
                html = `
                    <button class="btn btn-primary" onclick="app.showClaimModal()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                            <line x1="7" y1="13" x2="11" y2="13"/>
                        </svg>
                        申请认领
                    </button>
                `;
            } else {
                html = `
                    <button class="btn btn-success" onclick="app.showMarkFoundModal()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                        标记已找到
                    </button>
                `;
            }
        } else if (item.status === 'claiming') {
            html = `
                <button class="btn btn-success" onclick="app.showCompleteModal()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    确认完成
                </button>
            `;
        }

        container.innerHTML = html;
    },

    renderStatusTimeline(item) {
        const container = document.getElementById('detail-status-timeline');
        
        container.innerHTML = item.statusHistory.map((record, index) => `
            <div class="timeline-item">
                <div class="timeline-dot ${record.status}"></div>
                <div class="timeline-content">
                    <div class="timeline-title">${statusLabels[record.status]}</div>
                    <div class="timeline-time">${formatDateTime(record.time)}</div>
                    ${record.description ? `<p class="timeline-desc">${record.description}</p>` : ''}
                </div>
            </div>
        `).join('');
    },

    renderDetailComments(item) {
        const container = document.getElementById('detail-comments');
        const comments = mockData.comments.filter(c => c.itemId === item.id)
            .sort((a, b) => new Date(b.time) - new Date(a.time));

        if (comments.length === 0) {
            container.innerHTML = '<p class="empty-description" style="text-align: center; padding: 1rem;">暂无留言，快来抢沙发吧~</p>';
            return;
        }

        container.innerHTML = comments.map(comment => `
            <div class="comment-item">
                <div class="comment-header">
                    <div class="comment-author">
                        <div class="comment-avatar">${getAvatarChar(comment.name)}</div>
                        <span class="comment-name">${comment.name}</span>
                    </div>
                    <span class="comment-time">${formatTime(comment.time)}</span>
                </div>
                <p class="comment-content">${comment.content}</p>
            </div>
        `).join('');
    },

    initDefaultTime() {
        const timeInput = document.querySelector('input[name="time"]');
        if (timeInput) {
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            timeInput.value = now.toISOString().slice(0, 16);
        }
    },

    resetForm() {
        const form = document.getElementById('publish-form');
        if (form) {
            form.reset();
            this.initDefaultTime();
            document.getElementById('label-location').innerHTML = '丢失地点 <span class="required">*</span>';
            document.getElementById('label-time').innerHTML = '丢失时间 <span class="required">*</span>';
        }
    },

    handlePublish(form) {
        const formData = new FormData(form);
        const data = {
            id: generateId(),
            type: formData.get('type'),
            title: formData.get('title'),
            category: formData.get('category'),
            location: formData.get('location'),
            time: formData.get('time'),
            description: formData.get('description') || '',
            contactName: formData.get('contactName'),
            contactPhone: formData.get('contactPhone'),
            contactWechat: formData.get('contactWechat') || '',
            status: 'pending',
            createdAt: new Date().toISOString(),
            statusHistory: [
                {
                    status: 'pending',
                    time: new Date().toISOString(),
                    description: formData.get('type') === 'lost' ? '发布失物信息，等待有人认领' : '发布拾物信息，等待失主认领'
                }
            ],
            hasImage: false,
            imageStyle: Math.floor(Math.random() * 6)
        };

        mockData.items.unshift(data);

        updateCounts();
        saveData();

        this.initFilterOptions();
        this.showToast('发布成功！', 'success');
        this.navigateTo('list');
    },

    handleComment(form) {
        const formData = new FormData(form);
        const name = formData.get('commentName');
        const content = formData.get('commentContent');

        if (!name.trim() || !content.trim()) {
            this.showToast('请填写完整的留言信息', 'error');
            return;
        }

        const comment = {
            id: generateId(),
            itemId: this.currentItemId,
            name: name.trim(),
            content: content.trim(),
            time: new Date().toISOString()
        };

        mockData.comments.push(comment);
        saveData();
        
        form.reset();
        this.showToast('留言成功！', 'success');
        this.renderDetailComments(mockData.items.find(i => i.id === this.currentItemId));
    },

    handleImageUpload(input) {
        const file = input.files[0];
        if (file) {
            this.showToast('图片已添加（虚拟占位）', 'success');
        }
    },

    showClaimModal() {
        this.showModal(
            '申请认领',
            `
                <div class="form-group">
                    <label class="form-label">你的姓名 <span class="required">*</span></label>
                    <input type="text" id="claim-name" class="form-input" placeholder="请输入你的姓名">
                </div>
                <div class="form-group">
                    <label class="form-label">联系电话 <span class="required">*</span></label>
                    <input type="tel" id="claim-phone" class="form-input" placeholder="请输入手机号码">
                </div>
                <div class="form-group">
                    <label class="form-label">物品特征描述 <span class="required">*</span></label>
                    <textarea id="claim-description" class="form-textarea" rows="3" placeholder="请描述物品的特征，以便对方核实这确实是你的物品..."></textarea>
                </div>
            `,
            [
                { text: '取消', class: 'btn-outline', action: 'close' },
                { text: '提交申请', class: 'btn-primary', action: 'submitClaim' }
            ]
        );
    },

    showMarkFoundModal() {
        this.showModal(
            '标记已找到',
            `
                <div class="form-group">
                    <label class="form-label">找回情况</label>
                    <textarea id="found-description" class="form-textarea" rows="3" placeholder="简单描述一下找回的情况（选填）..."></textarea>
                </div>
                <p style="font-size: 0.75rem; color: var(--gray-500); margin-top: var(--spacing-sm);">
                    标记后，物品状态将更新为"已归还"，不再出现在待认领列表中。
                </p>
            `,
            [
                { text: '取消', class: 'btn-outline', action: 'close' },
                { text: '确认标记', class: 'btn-success', action: 'submitMarkFound' }
            ]
        );
    },

    showCompleteModal() {
        this.showModal(
            '确认完成',
            `
                <p style="color: var(--gray-700); line-height: 1.7;">
                    请确认物品已经成功归还。<br><br>
                    <strong>确认后：</strong><br>
                    • 物品状态将更新为"已归还"<br>
                    • 将从待认领列表中移除<br>
                    • 其他用户将无法再申请认领
                </p>
            `,
            [
                { text: '取消', class: 'btn-outline', action: 'close' },
                { text: '确认完成', class: 'btn-success', action: 'submitComplete' }
            ]
        );
    },

    showModal(title, body, actions) {
        const modal = document.getElementById('modal');
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = body;

        const footer = document.getElementById('modal-footer');
        footer.innerHTML = actions.map(action => `
            <button class="btn ${action.class}" data-action="${action.action}">
                ${action.text}
            </button>
        `).join('');

        footer.querySelectorAll('button').forEach(btn => {
            const action = btn.dataset.action;
            if (action === 'close') {
                btn.addEventListener('click', () => this.closeModal());
            } else {
                btn.addEventListener('click', () => this.handleModalAction(action));
            }
        });

        modal.classList.add('show');
    },

    closeModal() {
        const modal = document.getElementById('modal');
        modal.classList.remove('show');
    },

    handleModalAction(action) {
        const item = mockData.items.find(i => i.id === this.currentItemId);
        if (!item) return;

        switch (action) {
            case 'submitClaim':
                const claimName = document.getElementById('claim-name').value;
                const claimPhone = document.getElementById('claim-phone').value;
                const claimDesc = document.getElementById('claim-description').value;

                if (!claimName.trim() || !claimPhone.trim() || !claimDesc.trim()) {
                    this.showToast('请填写完整信息', 'error');
                    return;
                }

                item.status = 'claiming';
                item.statusHistory.push({
                    status: 'claiming',
                    time: new Date().toISOString(),
                    description: `${claimName}提交认领申请，描述特征为"${claimDesc}"，正在核实中`
                });

                saveData();
                this.closeModal();
                this.showToast('申请已提交，请等待对方核实', 'success');
                this.renderDetail(this.currentItemId);
                break;

            case 'submitMarkFound':
                const foundDesc = document.getElementById('found-description').value || '物品已找回';
                
                item.status = 'completed';
                item.statusHistory.push({
                    status: 'completed',
                    time: new Date().toISOString(),
                    description: foundDesc
                });

                updateCounts();
                saveData();
                this.closeModal();
                this.showToast('已标记为已找到！', 'success');
                this.renderDetail(this.currentItemId);
                break;

            case 'submitComplete':
                item.status = 'completed';
                item.statusHistory.push({
                    status: 'completed',
                    time: new Date().toISOString(),
                    description: '已核实身份，物品已成功归还'
                });

                updateCounts();
                saveData();
                this.closeModal();
                this.showToast('确认完成！物品状态已更新', 'success');
                this.renderDetail(this.currentItemId);
                break;
        }

        this.renderStats();
    },

    showToast(message, type = 'default') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');

        toast.className = 'toast';
        if (type === 'success') {
            toast.classList.add('success');
        } else if (type === 'error') {
            toast.classList.add('error');
        }

        toastMessage.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    },

    getLocationIcon(name) {
        const icons = {
            '图书馆': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
            '教学楼': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`,
            '食堂': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
            '宿舍': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
            '体育馆': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M4.93 4.93c4.69-4.69 11.28-2.14 14.14 0"/><path d="M19.07 19.07c-4.69 4.69-11.28 2.14-14.14 0"/></svg>`,
            '操场': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><circle cx="12" cy="12" r="3"/></svg>`,
            '校医院': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
            '行政楼': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4v14"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>`,
            '校门': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><rect x="3" y="7" width="18" height="14" rx="2" ry="2"/><path d="M12 7V3"/><path d="M8 3h8"/></svg>`,
            '其他': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
        };
        return icons[name] || icons['其他'];
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});