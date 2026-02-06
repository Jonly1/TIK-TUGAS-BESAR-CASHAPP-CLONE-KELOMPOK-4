let currentScreen = 'home';
let currentBalance = 88.44;
let profileGradient = 'linear-gradient(135deg,#667eea 0%,#764ba2 50%,#f093fb 100%)';
let cashValue = '0';
let cashOutValue = '0';
let payValue = '0';
let savingsAddValue = '0';
let savingsWithdrawValue = '0';
let bitcoinBalance = 0.000937; 

let profileData = {
    name: 'John Doe',
    tag: 'johndoe',
    phone: '+1 (555) 123-4567',
    email: 'john@email.com'
};

let goals = [
    { name: 'Vacation', target: 2000, current: 450 },
    { name: 'New iPhone', target: 1200, current: 875 }
];

let savingsHistory = [];

let selectedWithdrawGoals = new Set();

let allTransactions = [
    { icon: '👤', name: 'Sarah Johnson', date: 'Jan 31, 2026', amount: -45.00, type: 'sent', color: '#f5f5f5' },
    { icon: '👤', name: 'Mike Chen', date: 'Jan 31, 2026', amount: 120.00, type: 'received', color: '#f5f5f5' },
    { icon: '₿', name: 'Bitcoin Purchase', date: 'Jan 30, 2026', amount: -50.00, type: 'bitcoin', color: '#e8f9fc' },
    { icon: '📈', name: 'Apple (AAPL)', date: 'Jan 30, 2026', amount: -75.00, type: 'stocks', color: '#f0eeff' },
    { icon: '👤', name: 'Emma Davis', date: 'Jan 29, 2026', amount: -22.50, type: 'sent', color: '#f5f5f5' },
    { icon: '👤', name: 'James Wilson', date: 'Jan 29, 2026', amount: 85.00, type: 'received', color: '#f5f5f5' },
    { icon: '₿', name: 'Bitcoin Sale', date: 'Jan 28, 2026', amount: 32.40, type: 'bitcoin', color: '#e8f9fc' },
    { icon: '📈', name: 'Tesla (TSLA)', date: 'Jan 28, 2026', amount: -100.00, type: 'stocks', color: '#f0eeff' },
    { icon: '👤', name: 'Lisa Park', date: 'Jan 27, 2026', amount: 55.00, type: 'received', color: '#f5f5f5' },
    { icon: '👤', name: 'Tom Richards', date: 'Jan 27, 2026', amount: -18.75, type: 'sent', color: '#f5f5f5' },
    { icon: '📈', name: 'Alphabet (GOOGL)', date: 'Jan 26, 2026', amount: -60.00, type: 'stocks', color: '#f0eeff' },
    { icon: '₿', name: 'Bitcoin Purchase', date: 'Jan 25, 2026', amount: -40.00, type: 'bitcoin', color: '#e8f9fc' },
];

const paySuggestions = [
    { name: 'Sarah Johnson', tag: '$sarahj', color: '#f093fb', phone: '+1 (555) 234-5678' },
    { name: 'Mike Chen', tag: '$mikec99', color: '#4facfe', phone: '+1 (555) 345-6789' },
    { name: 'Emma Davis', tag: '$emmad', color: '#43e97b', phone: '+1 (555) 456-7890' },
    { name: 'James Wilson', tag: '$jameswil', color: '#fa709a', phone: '+1 (555) 567-8901' },
    { name: 'Lisa Park', tag: '$lisap', color: '#667eea', phone: '+1 (555) 678-9012' },
    { name: 'David Brown', tag: '$davidb', color: '#f5576c', phone: '+1 (555) 789-0123' },
    { name: 'Maria Garcia', tag: '$mariag', color: '#00f2fe', phone: '+1 (555) 890-1234' },
    { name: 'Chris Lee', tag: '$chrisl', color: '#38f9d7', phone: '+1 (555) 901-2345' },
    { name: 'Anna White', tag: '$annaw', color: '#fee140', phone: '+1 (555) 012-3456' },
    { name: 'Tom Harris', tag: '$tomh', color: '#764ba2', phone: '+1 (555) 123-4567' },
];

const stockOptions = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 228.50 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 195.20 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 403.70 },
    { symbol: 'AMZN', name: 'Amazon.com', price: 224.90 }
];
let selectedStock = 0;

function getCurrentDate() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    return `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
}

function addTransaction(icon, name, amount, type, color) {
    const transaction = {
        icon: icon,
        name: name,
        date: getCurrentDate(),
        amount: amount,
        type: type,
        color: color
    };
    allTransactions.unshift(transaction); 
    renderTransactions('all'); 
}

function showScreen(screenId) {
    if (screenId === currentScreen) return;
    const current = document.getElementById(currentScreen);
    const next = document.getElementById(screenId);

    current.classList.add('exiting');
    setTimeout(() => {
        current.classList.remove('active', 'exiting');
        next.classList.add('active');
        currentScreen = screenId;
        next.scrollTop = 0;
    }, 200);

    if (screenId === 'cashOut') {
        document.getElementById('availableBalanceLabel').textContent = 'Available: $' + currentBalance.toFixed(2);
    }
    
    if (screenId === 'savingsAddMoney') {
        document.getElementById('availableForSavings').textContent = currentBalance.toFixed(2);
    }
    
    if (screenId === 'savingsWithdraw') {
        renderWithdrawGoals();
    }
    
    if (screenId === 'savingsHistory') {
        renderSavingsHistory();
    }
    
    if (screenId === 'savingsDetail') {
        updateSavingsDetailDisplay();
    }
    
    if (screenId === 'bitcoinDetail') {
        updateBitcoinDisplay();
    }
}

function navTo(screenId, el) {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
    showScreen(screenId);
    
    if (screenId === 'search') {
        displaySearchResults('');
    }
}

function filterSearchResults(query) {
    displaySearchResults(query);
}

function displaySearchResults(query) {
    const container = document.getElementById('searchResults');
    const searchQuery = query.toLowerCase().trim();
    
    if (searchQuery === '') {
        container.innerHTML = `
            <div class="search-category-title">Recent</div>
            ${paySuggestions.slice(0, 5).map(person => createSearchResultHTML(person)).join('')}
            <div class="search-category-title">All Contacts</div>
            ${paySuggestions.slice(5).map(person => createSearchResultHTML(person)).join('')}
        `;
    } else {
        const filtered = paySuggestions.filter(person => 
            person.name.toLowerCase().includes(searchQuery) || 
            person.tag.toLowerCase().includes(searchQuery) ||
            person.phone.includes(searchQuery)
        );
        
        if (filtered.length === 0) {
            container.innerHTML = '<div class="search-empty">No results found</div>';
        } else {
            container.innerHTML = filtered.map(person => createSearchResultHTML(person)).join('');
        }
    }
}

function createSearchResultHTML(person) {
    return `
        <div class="search-result-item" onclick="selectPersonToPay('${person.name}', '${person.tag}')">
            <div class="search-result-avatar" style="background:${person.color};">${person.name[0]}</div>
            <div class="search-result-info">
                <div class="search-result-name">${person.name}</div>
                <div class="search-result-tag">${person.tag}</div>
            </div>
        </div>
    `;
}

function selectPersonToPay(name, tag) {
    document.getElementById('payRecipientInput').value = name + ' ' + tag;
    showScreen('pay');
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.getElementById('navPay').classList.add('active');
}


function updateBalanceDisplay() {
    document.getElementById('balanceAmount').textContent = '$' + currentBalance.toFixed(2);
}

function addDigit(d) {
    if (d === '.' && cashValue.includes('.')) return;
    cashValue = (cashValue === '0' && d !== '.') ? d : cashValue + d;
    document.getElementById('cashInput').value = '$' + cashValue;
    validateAddCashButton();
}
function deleteDigit() {
    cashValue = cashValue.length > 1 ? cashValue.slice(0, -1) : '0';
    document.getElementById('cashInput').value = '$' + cashValue;
    validateAddCashButton();
}

function validateAddCashButton() {
    const amt = parseFloat(cashValue);
    const btn = document.getElementById('addCashBtn');
    if (btn) {
        const canAdd = amt > 0;
        btn.disabled = !canAdd;
        btn.style.background = canAdd ? '#00D632' : '#ccc';
        btn.style.cursor = canAdd ? 'pointer' : 'not-allowed';
        btn.style.opacity = canAdd ? '1' : '0.6';
    }
}

function confirmAddCash() {
    const amt = parseFloat(cashValue);
    if (amt > 0) {
        currentBalance += amt;
        updateBalanceDisplay();
        
        addTransaction('💵', 'Added Cash', amt, 'received', '#f5f5f5');
        
        cashValue = '0';
        document.getElementById('cashInput').value = '$0';
        validateAddCashButton();
        showScreen('home');
    }
}

// ===================== CASH OUT =====================
function addDigitOut(d) {
    if (d === '.' && cashOutValue.includes('.')) return;
    cashOutValue = (cashOutValue === '0' && d !== '.') ? d : cashOutValue + d;
    document.getElementById('cashOutInput').value = '$' + cashOutValue;
    validateCashOut();
}
function deleteDigitOut() {
    cashOutValue = cashOutValue.length > 1 ? cashOutValue.slice(0, -1) : '0';
    document.getElementById('cashOutInput').value = '$' + cashOutValue;
    validateCashOut();
}
function validateCashOut() {
    const amt = parseFloat(cashOutValue);
    const btn = document.getElementById('cashOutBtn');
    btn.disabled = !(amt > 0 && amt <= currentBalance);
    btn.style.background = btn.disabled ? '#ccc' : '#00D632';
}
function confirmCashOut() {
    const amt = parseFloat(cashOutValue);
    if (amt > 0 && amt <= currentBalance) {
        currentBalance -= amt;
        updateBalanceDisplay();
        
        addTransaction('🏦', 'Cashed Out', -amt, 'sent', '#f5f5f5');
        
        cashOutValue = '0';
        document.getElementById('cashOutInput').value = '$0';
        showScreen('home');
    }
}

function addDigitPay(d) {
    if (d === '.' && payValue.includes('.')) return;
    payValue = (payValue === '0' && d !== '.') ? d : payValue + d;
    document.getElementById('payInput').value = '$' + payValue;
    validatePayButton();
}
function deleteDigitPay() {
    payValue = payValue.length > 1 ? payValue.slice(0, -1) : '0';
    document.getElementById('payInput').value = '$' + payValue;
    validatePayButton();
}

function validatePayButton() {
    const amt = parseFloat(payValue);
    const btn = document.getElementById('payBtn');
    if (btn) {
        const canPay = amt > 0 && amt <= currentBalance;
        btn.disabled = !canPay;
        btn.style.background = canPay ? '#00D632' : '#ccc';
        btn.style.cursor = canPay ? 'pointer' : 'not-allowed';
        btn.style.opacity = canPay ? '1' : '0.6';
    }
}

function confirmPay() {
    const amt = parseFloat(payValue);
    const recipientInput = document.getElementById('payRecipientInput').value;
    const recipientName = recipientInput || 'Someone';
    
    if (amt > 0 && amt <= currentBalance) {
        currentBalance -= amt;
        updateBalanceDisplay();
        
        // Add transaction to activity
        addTransaction('👤', recipientName, -amt, 'sent', '#f5f5f5');
        
        alert('Payment of $' + amt.toFixed(2) + ' sent!');
        payValue = '0';
        document.getElementById('payInput').value = '$0';
        document.getElementById('payRecipientInput').value = '';
        validatePayButton();
        showScreen('home');
    } else if (amt > currentBalance) {
        alert('Insufficient balance!');
    }
}
function filterSuggestions(val) {
    const container = document.getElementById('paySuggestions');
    const filtered = val.length === 0 ? paySuggestions : paySuggestions.filter(s => s.name.toLowerCase().includes(val.toLowerCase()) || s.tag.toLowerCase().includes(val.toLowerCase()));
    container.innerHTML = filtered.map(s => `
        <div class="pay-suggestion" onclick="selectPayRecipient('${s.name}','${s.tag}')">
            <div class="pay-suggestion-avatar" style="background:${s.color};">${s.name[0]}</div>
            <div class="pay-suggestion-info"><div class="pay-suggestion-name">${s.name}</div><div class="pay-suggestion-tag">${s.tag}</div></div>
        </div>
    `).join('');
}
function selectPayRecipient(name, tag) {
    document.getElementById('payRecipientInput').value = name + ' ' + tag;
    document.getElementById('paySuggestions').innerHTML = '';
}

function renderTransactions(filter) {
    const list = document.getElementById('transactionList');
    const filtered = filter === 'all' ? allTransactions : allTransactions.filter(t => t.type === filter);
    list.innerHTML = filtered.map(t => `
        <div class="transaction-item">
            <div class="transaction-icon" style="background:${t.color};">${t.icon}</div>
            <div class="transaction-info">
                <div class="transaction-name">${t.name}</div>
                <div class="transaction-date">${t.date}</div>
            </div>
            <div class="transaction-amount ${t.amount >= 0 ? 'amount-positive' : 'amount-negative'}">${t.amount >= 0 ? '+' : ''}$${Math.abs(t.amount).toFixed(2)}</div>
        </div>
    `).join('');
}

document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', function() {
        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        renderTransactions(this.dataset.filter);
    });
});

function changeProfileColor(el, gradient) {
    profileGradient = gradient;
    document.querySelectorAll('.color-option').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('profilePicLarge').style.background = gradient;
    document.querySelector('.profile-pic').style.background = gradient;
}

function saveProfile() {
    profileData.name = document.getElementById('editName').value;
    profileData.tag = document.getElementById('editTag').value;
    profileData.phone = document.getElementById('editPhone').value;
    profileData.email = document.getElementById('editEmail').value;
    
    document.getElementById('profileDisplayName').textContent = profileData.name;
    document.getElementById('profileDisplayTag').textContent = '$' + profileData.tag;
    document.getElementById('profileFieldName').textContent = profileData.name;
    document.getElementById('profileFieldTag').textContent = '$' + profileData.tag;
    document.getElementById('profileFieldPhone').textContent = profileData.phone;
    document.getElementById('profileFieldEmail').textContent = profileData.email;
    
    alert('Profile saved!');
    showScreen('profile');
}


function saveProfile() {
    profileData.name = document.getElementById('profileName').value;
    profileData.tag = document.getElementById('profileTag').value;
    profileData.phone = document.getElementById('profilePhone').value;
    profileData.email = document.getElementById('profileEmail').value;
    alert('Profile saved!');
    showScreen('home');
}
function changeGradient(grad) {
    profileGradient = grad;
    document.querySelectorAll('.gradient-option').forEach(g => g.classList.remove('selected'));
    event.target.classList.add('selected');
    const pfp = document.querySelector('.profile-pic');
    pfp.style.background = profileGradient;
    document.querySelector('.detail-back-btn').style.background = 'rgba(255,255,255,0.15)';
}

function renderGoals() {
    const list = document.getElementById('goalsList');
    if (!list) return;
    list.innerHTML = goals.map((g, i) => {
        const percentage = Math.min((g.current/g.target)*100, 100);
        const isComplete = g.current >= g.target;
        return `
        <div class="goal-item ${isComplete ? 'goal-complete' : ''}">
            <div class="goal-item-left">
                <span class="goal-item-name">${g.name} ${isComplete ? '✓' : ''}</span>
                <div class="goal-progress-bar">
                    <div class="goal-progress-fill" style="width:${percentage}%; background: ${isComplete ? '#00D632' : 'linear-gradient(90deg, #00D632, #00A826)'}"></div>
                </div>
            </div>
            <span class="goal-item-amount ${isComplete ? 'goal-achieved' : ''}">$${g.current.toFixed(0)} / $${g.target.toLocaleString()}</span>
            <button onclick="deleteGoal(${i})" class="goal-delete-btn">Delete</button>
        </div>
    `}).join('');
}

function addGoal() {
    const name = document.getElementById('goalNameInput').value.trim();
    const amount = parseFloat(document.getElementById('goalAmountInput').value);
    if (name && amount > 0) {
        goals.push({ name, target: amount, current: 0 });
        renderGoals();
        updateSavingsDetailDisplay();
        document.getElementById('goalNameInput').value = '';
        document.getElementById('goalAmountInput').value = '';
    }
}

function deleteGoal(index) {
    const goal = goals[index];
    const hasBalance = goal.current > 0;
    
    let confirmMessage = `Are you sure you want to delete the goal "${goal.name}"?`;
    if (hasBalance) {
        confirmMessage += `\n\nThis goal has $${goal.current.toFixed(2)} saved. The money will be returned to your cash balance.`;
    }
    
    if (confirm(confirmMessage)) {
        if (hasBalance) {
            currentBalance += goal.current;
            updateBalanceDisplay();
            alert(`$${goal.current.toFixed(2)} has been returned to your cash balance.`);
        }
        
        goals.splice(index, 1);
        renderGoals();
        updateSavingsDetailDisplay();
    }
}

function addDigitSavings(d) {
    if (d === '.' && savingsAddValue.includes('.')) return;
    savingsAddValue = (savingsAddValue === '0' && d !== '.') ? d : savingsAddValue + d;
    document.getElementById('savingsAddInput').value = '$' + savingsAddValue;
    validateAddToSavings();
}

function deleteDigitSavings() {
    savingsAddValue = savingsAddValue.length > 1 ? savingsAddValue.slice(0, -1) : '0';
    document.getElementById('savingsAddInput').value = '$' + savingsAddValue;
    validateAddToSavings();
}

function validateAddToSavings() {
    const amt = parseFloat(savingsAddValue);
    const btn = document.getElementById('confirmAddToSavingsBtn');
    if (btn) {
        btn.disabled = !(amt > 0 && amt <= currentBalance);
        btn.style.background = btn.disabled ? '#ccc' : '#00D632';
    }
}

function confirmAddToSavings() {
    const amt = parseFloat(savingsAddValue);
    
    if (amt <= 0) {
        alert('Please enter an amount greater than $0');
        return;
    }
    
    if (amt > currentBalance) {
        alert('Insufficient balance!');
        return;
    }
    
    if (goals.length === 0) {
        alert('Please create a savings goal first!');
        return;
    }
    
    const allGoalsComplete = goals.every(g => g.current >= g.target);
    if (allGoalsComplete) {
        alert('🎉 Congratulations! All your savings goals have been achieved!\n\nCreate new goals to continue saving.');
        savingsAddValue = '0';
        document.getElementById('savingsAddInput').value = '$0';
        return;
    }
    
    let remainingAmount = amt;
    const completedGoals = [];
    
    for (let i = 0; i < goals.length && remainingAmount > 0; i++) {
        const goal = goals[i];
        
        if (goal.current >= goal.target) {
            continue;
        }
        
        const needed = goal.target - goal.current;
        
        if (remainingAmount >= needed) {
            goal.current = goal.target;
            remainingAmount -= needed;
            completedGoals.push(goal.name);
        } else {
            goal.current += remainingAmount;
            remainingAmount = 0;
        }
    }
    
    currentBalance -= amt;
    updateBalanceDisplay();
    renderGoals();
    updateSavingsDetailDisplay();
    
    addSavingsHistory('deposit', amt, 'Added to savings goals');
    
    let message = `Successfully added $${amt.toFixed(2)} to your savings!`;
    
    if (completedGoals.length > 0) {
        message += '\n\n🎉 Goal' + (completedGoals.length > 1 ? 's' : '') + ' Achieved:\n';
        completedGoals.forEach(goalName => {
            message += '✓ ' + goalName + '\n';
        });
        
        const hasMoreGoals = goals.some(g => g.current < g.target);
        if (hasMoreGoals) {
            message += '\nContinuing to next goal...';
        } else {
            message += '\nAll goals complete! Create new goals to keep saving.';
        }
    }
    
    alert(message);
    
    savingsAddValue = '0';
    document.getElementById('savingsAddInput').value = '$0';
    
    showScreen('savingsDetail');
}

function renderWithdrawGoals() {
    selectedWithdrawGoals.clear();
    const list = document.getElementById('withdrawGoalsList');
    if (!list) return;
    
    if (goals.length === 0 || goals.every(g => g.current === 0)) {
        list.innerHTML = `
            <div style="text-align: center; padding: 20px; color: #999;">
                <div style="font-size: 32px; margin-bottom: 8px;">💰</div>
                <div style="font-size: 14px;">No savings to withdraw</div>
            </div>
        `;
        const totalEl = document.getElementById('withdrawTotalAmount');
        if (totalEl) totalEl.textContent = '$0.00';
        return;
    }
    
    list.innerHTML = goals.map((g, i) => {
        if (g.current === 0) return '';
        const isComplete = g.current >= g.target;
        return `
            <div style="display: flex; align-items: center; padding: 12px; border-bottom: 1px solid #f5f5f5; cursor: pointer;" onclick="toggleWithdrawGoal(${i})">
                <input type="checkbox" id="withdrawGoal${i}" style="margin-right: 12px; width: 18px; height: 18px; cursor: pointer;" onchange="event.stopPropagation(); toggleWithdrawGoal(${i})">
                <div style="flex: 1;">
                    <div style="font-size: 14px; font-weight: 600; color: #000;">${g.name} ${isComplete ? '✓' : ''}</div>
                    <div style="font-size: 12px; color: #999; margin-top: 2px;">$${g.current.toFixed(2)} available</div>
                </div>
            </div>
        `;
    }).join('');
    
    updateWithdrawTotal();
}

function toggleWithdrawGoal(index) {
    const checkbox = document.getElementById('withdrawGoal' + index);
    if (!checkbox) return;
    checkbox.checked = !checkbox.checked;
    
    if (checkbox.checked) {
        selectedWithdrawGoals.add(index);
    } else {
        selectedWithdrawGoals.delete(index);
    }
    
    updateWithdrawTotal();
}

function updateWithdrawTotal() {
    let total = 0;
    selectedWithdrawGoals.forEach(index => {
        total += goals[index].current;
    });
    
    const totalEl = document.getElementById('withdrawTotalAmount');
    if (totalEl) totalEl.textContent = '$' + total.toFixed(2);
    
    const btn = document.getElementById('confirmWithdrawSelectedBtn');
    if (btn) {
        const canWithdraw = total > 0;
        btn.disabled = !canWithdraw;
        btn.style.background = canWithdraw ? '#00D632' : '#ccc';
        btn.style.cursor = canWithdraw ? 'pointer' : 'not-allowed';
        btn.style.opacity = canWithdraw ? '1' : '0.6';
    }
}

function confirmWithdrawSelected() {
    if (selectedWithdrawGoals.size === 0) {
        alert('Please select at least one goal to withdraw from');
        return;
    }
    
    let totalAmount = 0;
    const withdrawnGoals = [];
    
    selectedWithdrawGoals.forEach(index => {
        const goal = goals[index];
        totalAmount += goal.current;
        withdrawnGoals.push({ name: goal.name, amount: goal.current });
    });
    
    if (totalAmount === 0) {
        alert('Selected goals have no money to withdraw');
        return;
    }
    
    let confirmMsg = `Withdraw $${totalAmount.toFixed(2)} from:\n\n`;
    withdrawnGoals.forEach(g => {
        confirmMsg += `• ${g.name}: $${g.amount.toFixed(2)}\n`;
    });
    confirmMsg += '\nThis will move the money to your cash balance.';
    
    if (!confirm(confirmMsg)) {
        return;
    }
    
    selectedWithdrawGoals.forEach(index => {
        const goal = goals[index];
        goal.current = 0;
    });
    
    currentBalance += totalAmount;
    updateBalanceDisplay();
    renderGoals();
    updateSavingsDetailDisplay();
    
    addSavingsHistory('withdrawal', totalAmount, 'Withdrawn from ' + withdrawnGoals.length + ' goal(s)');
    
    let message = `Successfully withdrew $${totalAmount.toFixed(2)} to your cash balance!\n\nWithdrawn from:\n`;
    withdrawnGoals.forEach(g => {
        message += `• ${g.name}: $${g.amount.toFixed(2)}\n`;
    });
    
    alert(message);
    
    showScreen('savingsDetail');
}

function updateSavingsDetailDisplay() {
    const totalSavings = goals.reduce((sum, goal) => sum + goal.current, 0);
    
    const balanceElement = document.querySelector('#savingsDetail .detail-balance');
    if (balanceElement) {
        balanceElement.textContent = '$' + totalSavings.toFixed(2);
    }
    
    const savingsCards = document.querySelectorAll('.asset-card');
    if (savingsCards.length > 0) {
        const savingsValueElement = savingsCards[0].querySelector('.asset-value');
        if (savingsValueElement) {
            savingsValueElement.textContent = '$' + totalSavings.toFixed(2);
        }
    }
    
    const completedGoals = goals.filter(g => g.current >= g.target).length;
    const totalGoals = goals.length;
    const changeElement = document.querySelector('#savingsDetail .detail-change');
    if (changeElement) {
        if (totalGoals === 0) {
            changeElement.textContent = 'Create a goal to start saving';
        } else if (completedGoals === totalGoals) {
            changeElement.textContent = `🎉 All ${totalGoals} goal${totalGoals > 1 ? 's' : ''} achieved!`;
        } else {
            changeElement.textContent = `${completedGoals}/${totalGoals} goal${totalGoals > 1 ? 's' : ''} completed`;
        }
    }
}

function addSavingsHistory(type, amount, description) {
    const now = new Date();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dateStr = monthNames[now.getMonth()] + ' ' + now.getDate() + ', ' + now.getFullYear();
    
    savingsHistory.unshift({
        type: type, 
        amount: amount,
        description: description,
        date: dateStr,
        timestamp: now.getTime()
    });
}

function renderSavingsHistory() {
    const list = document.getElementById('savingsHistoryList');
    const totalValue = document.getElementById('historyTotalValue');
    
    if (!list || !totalValue) return;
    
    if (savingsHistory.length === 0) {
        list.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #999;">
                <div style="font-size: 48px; margin-bottom: 10px;">📋</div>
                <div style="font-size: 15px;">No transactions yet</div>
                <div style="font-size: 13px; margin-top: 5px;">Your savings activity will appear here</div>
            </div>
        `;
        totalValue.textContent = '$0.00';
        return;
    }
    
    const netTotal = savingsHistory.reduce((sum, item) => {
        return sum + (item.type === 'deposit' ? -item.amount : item.amount);
    }, 0);
    
    totalValue.textContent = '$' + netTotal.toFixed(2);
    totalValue.style.color = netTotal >= 0 ? '#00D632' : '#FF3B30';
    
    list.innerHTML = savingsHistory.map(item => `
        <div class="history-item">
            <div class="history-item-left">
                <span class="history-item-label">${item.description}</span>
                <span class="history-item-date">${item.date}</span>
            </div>
            <span class="history-item-amount" style="color: ${item.type === 'deposit' ? '#00D632' : '#FF3B30'}">
                ${item.type === 'deposit' ? '+' : '-'}$${item.amount.toFixed(2)}
            </span>
        </div>
    `).join('');
}

function toggleAutoSave() {
    const toggle = document.getElementById('autoSaveToggle');
    if (toggle) toggle.classList.toggle('on');
}

function toggleRoundup() {
    const toggle = document.getElementById('roundupToggle');
    if (toggle) toggle.classList.toggle('on');
}

const BTC_PRICE = 98240; 

function updateBitcoinDisplay() {
    const usdValue = bitcoinBalance * BTC_PRICE;
    
    const detailBalance = document.querySelector('#bitcoinDetail .detail-balance');
    if (detailBalance) {
        detailBalance.textContent = '$' + usdValue.toFixed(2);
    }
    
    const statCards = document.querySelectorAll('#bitcoinDetail .bitcoin-stat-value');
    if (statCards.length >= 3) {
        statCards[0].textContent = '$' + usdValue.toFixed(2);
        statCards[2].textContent = bitcoinBalance.toFixed(6);
    }
    
    const homeAssets = document.querySelectorAll('.asset-card');
    if (homeAssets[1]) { 
        const valueEl = homeAssets[1].querySelector('.asset-value');
        if (valueEl) {
            valueEl.textContent = '$' + usdValue.toFixed(2);
        }
    }
}

function updateBtcEquiv(screen) {
    if (screen === 'buy') {
        const usd = parseFloat(document.getElementById('buyBtcInput').value) || 0;
        const btc = usd / BTC_PRICE;
        const fee = usd * 0.01;
        const totalCost = usd + fee;
        
        document.getElementById('buyBtcEquiv').textContent = btc.toFixed(8) + ' BTC';
        document.getElementById('buyFee').textContent = '$' + fee.toFixed(2);
        document.getElementById('buyTotal').textContent = '$' + totalCost.toFixed(2);
        
        const btn = document.querySelector('#buyBitcoin .buy-btn');
        if (btn) {
            const canBuy = usd > 0 && totalCost <= currentBalance;
            btn.disabled = !canBuy;
            btn.style.background = canBuy ? '#00D632' : '#ccc';
            btn.style.cursor = canBuy ? 'pointer' : 'not-allowed';
            btn.style.opacity = canBuy ? '1' : '0.6';
        }
    } else if (screen === 'sell') {
        const btc = parseFloat(document.getElementById('sellBtcInput').value) || 0;
        const usd = btc * BTC_PRICE;
        const fee = usd * 0.01;
        const netReceived = usd - fee;
        
        document.getElementById('sellBtcEquiv').textContent = '$' + netReceived.toFixed(2);
        document.getElementById('sellFee').textContent = '$' + fee.toFixed(2);
        document.getElementById('sellTotal').textContent = '$' + netReceived.toFixed(2);
        
        const btn = document.querySelector('#sellBitcoin .sell-btn');
        if (btn) {
            const canSell = btc > 0 && btc <= bitcoinBalance;
            btn.disabled = !canSell;
            btn.style.background = canSell ? '#FF3B30' : '#ccc';
            btn.style.cursor = canSell ? 'pointer' : 'not-allowed';
            btn.style.opacity = canSell ? '1' : '0.6';
        }
    } else if (screen === 'send') {
        const btc = parseFloat(document.getElementById('sendBtcInput').value) || 0;
        const fee = 0.00001;
        const totalBtc = btc + fee;
        const usdValue = btc * BTC_PRICE;
        const recipient = document.getElementById('sendBtcRecipient').value.trim();
        
        document.getElementById('sendBtcEquiv').textContent = '$' + usdValue.toFixed(2);
        document.getElementById('sendFee').textContent = fee.toFixed(8) + ' BTC';
        document.getElementById('sendTotal').textContent = totalBtc.toFixed(6) + ' BTC';
        
        const btn = document.querySelector('#sendBitcoin .send-btn');
        if (btn) {
            const hasRecipient = recipient.length > 0 && 
                                (recipient.startsWith('$') || recipient.includes('@') || recipient.length >= 26);
            const canSend = btc > 0 && totalBtc <= bitcoinBalance && hasRecipient;
            btn.disabled = !canSend;
            btn.style.background = canSend ? '#00D632' : '#ccc';
            btn.style.cursor = canSend ? 'pointer' : 'not-allowed';
            btn.style.opacity = canSend ? '1' : '0.6';
        }
    }
}

function confirmBuyBitcoin() {
    const usd = parseFloat(document.getElementById('buyBtcInput').value) || 0;
    
    if (usd <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    const fee = usd * 0.01;
    const totalCost = usd + fee;
    
    if (totalCost > currentBalance) {
        alert('Insufficient balance! You need $' + totalCost.toFixed(2) + ' but only have $' + currentBalance.toFixed(2));
        return;
    }
    
    const btc = usd / BTC_PRICE;
    
    currentBalance -= totalCost;
    updateBalanceDisplay();
    
    bitcoinBalance += btc;
    updateBitcoinDisplay();
    
    addTransaction('₿', 'Bitcoin Purchase', -totalCost, 'bitcoin', '#e8f9fc');
    
    alert('Bought ' + btc.toFixed(8) + ' BTC for $' + usd.toFixed(2) + ' (+ $' + fee.toFixed(2) + ' fee)!');
    document.getElementById('buyBtcInput').value = '';
    updateBtcEquiv('buy');
    showScreen('bitcoinDetail');
}

function confirmSellBitcoin() {
    const btc = parseFloat(document.getElementById('sellBtcInput').value) || 0;
    
    if (btc <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (btc > bitcoinBalance) {
        alert('Insufficient Bitcoin! You only have ' + bitcoinBalance.toFixed(8) + ' BTC');
        return;
    }
    
    const usd = btc * BTC_PRICE;
    const fee = usd * 0.01;
    const totalReceived = usd - fee;
    
    bitcoinBalance -= btc;
    updateBitcoinDisplay();
    
    currentBalance += totalReceived;
    updateBalanceDisplay();
    
    addTransaction('₿', 'Bitcoin Sale', totalReceived, 'bitcoin', '#e8f9fc');
    
    alert('Sold ' + btc.toFixed(6) + ' BTC for $' + totalReceived.toFixed(2) + ' (after $' + fee.toFixed(2) + ' fee)!');
    document.getElementById('sellBtcInput').value = '';
    updateBtcEquiv('sell');
    showScreen('bitcoinDetail');
}

function confirmSendBitcoin() {
    const btc = parseFloat(document.getElementById('sendBtcInput').value) || 0;
    const recipient = document.getElementById('sendBtcRecipient').value.trim();
    const fee = 0.00001;
    const totalBtc = btc + fee;
    
    if (!recipient) {
        alert('Please enter a recipient ($Cashtag, email, or BTC address)');
        return;
    }
    
    const isValidRecipient = recipient.startsWith('$') || recipient.includes('@') || recipient.length >= 26;
    if (!isValidRecipient) {
        alert('Please enter a valid $Cashtag (e.g., $username), email, or BTC address');
        return;
    }
    
    if (btc <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (totalBtc > bitcoinBalance) {
        alert('Insufficient Bitcoin! You need ' + totalBtc.toFixed(8) + ' BTC (including fee) but only have ' + bitcoinBalance.toFixed(8) + ' BTC');
        return;
    }
    
    bitcoinBalance -= totalBtc;
    updateBitcoinDisplay();
    
    const usdValue = btc * BTC_PRICE;
    const recipientName = recipient.startsWith('$') ? recipient : (recipient.includes('@') ? recipient.split('@')[0] : 'BTC Address');
    addTransaction('₿', 'Bitcoin Sent to ' + recipientName, -usdValue, 'bitcoin', '#e8f9fc');
    
    alert('Sent ' + btc.toFixed(6) + ' BTC to ' + recipient + ' (+ ' + fee.toFixed(8) + ' BTC network fee)!');
    document.getElementById('sendBtcInput').value = '';
    document.getElementById('sendBtcRecipient').value = '';
    updateBtcEquiv('send');
    showScreen('bitcoinDetail');
}

document.querySelectorAll('.chart-time-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.chart-time-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

function selectStock(idx) {
    selectedStock = idx;
    document.querySelectorAll('.stock-option').forEach((o, i) => {
        o.classList.toggle('selected', i === idx);
    });
    updateStockShares();
}
function updateStockShares() {
    const amt = parseFloat(document.getElementById('buyStockAmount').value) || 0;
    const price = stockOptions[selectedStock].price;
    const shares = amt / price;
    document.getElementById('stockSharesEquiv').textContent = shares.toFixed(4) + ' shares of ' + stockOptions[selectedStock].symbol;
    
    const btn = document.querySelector('.stocks-buy-btn');
    if (amt > currentBalance || amt <= 0) {
        btn.disabled = true;
        btn.style.background = '#ccc';
        btn.style.cursor = 'not-allowed';
    } else {
        btn.disabled = false;
        btn.style.background = '#8B5CF6';
        btn.style.cursor = 'pointer';
    }
}
function confirmBuyStocks() {
    const amt = parseFloat(document.getElementById('buyStockAmount').value) || 0;
    
    if (amt <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (amt > currentBalance) {
        alert('Insufficient balance! You only have $' + currentBalance.toFixed(2));
        return;
    }
    
    const price = stockOptions[selectedStock].price;
    const shares = amt / price;
    stockHoldings[selectedStock].shares += shares;
    
    currentBalance -= amt;
    updateBalanceDisplay();
    
    addTransaction('📈', stockOptions[selectedStock].name + ' (' + stockOptions[selectedStock].symbol + ')', -amt, 'stocks', '#f0eeff');
    
    alert('Invested $' + amt.toFixed(2) + ' in ' + stockOptions[selectedStock].symbol + '!');
    
    document.getElementById('sellStockOpt' + selectedStock).querySelector('.stock-option-name').textContent = 
        stockOptions[selectedStock].symbol + ' • ' + stockHoldings[selectedStock].shares.toFixed(2) + ' shares';
    
    document.getElementById('buyStockAmount').value = '';
    updateStockShares();
    showScreen('stocksDetail');
}

let selectedSellStock = 0;
const stockHoldings = [
    { symbol: 'AAPL', shares: 5.27 },
    { symbol: 'GOOGL', shares: 4.57 },
    { symbol: 'TSLA', shares: 1.36 },
    { symbol: 'AMZN', shares: 1.56 }
];

function selectSellStock(idx) {
    selectedSellStock = idx;
    document.querySelectorAll('#sellStocks .stock-option').forEach((o, i) => {
        o.classList.toggle('selected', i === idx);
    });
    updateSellStockValue();
}

function updateSellStockValue() {
    const shares = parseFloat(document.getElementById('sellStockShares').value) || 0;
    const price = stockOptions[selectedSellStock].price;
    const value = shares * price;
    const availableShares = stockHoldings[selectedSellStock].shares;
    
    document.getElementById('sellStockValueEquiv').textContent = '$' + value.toFixed(2);
    
    const btn = document.querySelector('#sellStocks .stocks-buy-btn');
    if (btn) {
        const canSell = shares > 0 && shares <= availableShares;
        btn.disabled = !canSell;
        btn.style.background = canSell ? '#FF3B30' : '#ccc';
        btn.style.cursor = canSell ? 'pointer' : 'not-allowed';
        btn.style.opacity = canSell ? '1' : '0.6';
    }
}

function confirmSellStocks() {
    const shares = parseFloat(document.getElementById('sellStockShares').value) || 0;
    const availableShares = stockHoldings[selectedSellStock].shares;
    
    if (shares <= 0) {
        alert('Please enter a valid number of shares');
        return;
    }
    
    if (shares > availableShares) {
        alert('You only have ' + availableShares.toFixed(2) + ' shares of ' + stockOptions[selectedSellStock].symbol);
        return;
    }
    
    const price = stockOptions[selectedSellStock].price;
    const value = shares * price;
    
    stockHoldings[selectedSellStock].shares -= shares;
    
    currentBalance += value;
    updateBalanceDisplay();
    
    addTransaction('📈', stockOptions[selectedSellStock].name + ' (' + stockOptions[selectedSellStock].symbol + ') Sale', value, 'stocks', '#f0eeff');
    
    alert('Sold ' + shares.toFixed(4) + ' shares of ' + stockOptions[selectedSellStock].symbol + ' for $' + value.toFixed(2) + '!');
    
    document.getElementById('sellStockOpt' + selectedSellStock).querySelector('.stock-option-name').textContent = 
        stockOptions[selectedSellStock].symbol + ' • ' + stockHoldings[selectedSellStock].shares.toFixed(2) + ' shares';
    
    document.getElementById('sellStockShares').value = '';
    updateSellStockValue();
    showScreen('stocksDetail');
}

document.addEventListener('DOMContentLoaded', function() {
    renderGoals();
    renderTransactions('all');
    updateSavingsDetailDisplay();
});
