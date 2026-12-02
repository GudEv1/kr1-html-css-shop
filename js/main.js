// ==========================================
// 1. МОДАЛЬНОЕ ОКНО (Старая логика)
// ==========================================
const orderDialog = document.getElementById('order-dialog');
const orderButtons = document.querySelectorAll('.product-card__button');
const closeDialogButton = document.getElementById('close-order-dialog');
const selectedProductInput = document.getElementById('selected-product');
const dialogProductLabel = document.getElementById('order-dialog-product');
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

if (orderButtons && orderDialog) {
  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const productName = button.dataset.product;
      if (selectedProductInput) selectedProductInput.value = productName;
      if (dialogProductLabel) dialogProductLabel.textContent = 'Вы заказываете: ' + productName;
      orderDialog.showModal();
      const firstInput = document.getElementById('order-name');
      if (firstInput) firstInput.focus();
    });
  });

  if (closeDialogButton) {
    closeDialogButton.addEventListener('click', () => orderDialog.close());
  }

  orderDialog.addEventListener('click', (event) => {
    if (event.target === orderDialog) orderDialog.close();
  });
}

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formElements = Array.from(orderForm.elements);
    formElements.forEach((el) => { if (el.willValidate) el.removeAttribute('aria-invalid'); });
    
    if (!orderForm.checkValidity()) {
      formElements.forEach((el) => {
        if (el.willValidate && !el.checkValidity()) el.setAttribute('aria-invalid', 'true');
      });
      orderForm.reportValidity();
      return;
    }

    // Показываем старое сообщение в модалке
    if (successMessage) {
      successMessage.hidden = false;
      orderForm.reset();
      setTimeout(() => {
        orderDialog.close();
        successMessage.hidden = true;
      }, 2000);
    }

    // ДОРАБОТКА 5: Показываем красивое Toast-уведомление
    showToast('✅ Заявка успешно отправлена! Мы скоро свяжемся с вами.');
  });
}

// Кнопка наверх
const scrollTopButton = document.getElementById('scroll-top-button');
if (scrollTopButton) {
  scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ==========================================
// ДОРАБОТКА 1: Светлая/Темная тема с анимацией
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggleBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  });
  // Установить иконку при загрузке
  themeToggleBtn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
}

// ==========================================
// ДОРАБОТКА 2: Поиск по сайту
// ==========================================
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const searchClose = document.getElementById('search-close');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

const siteData = [
  { title: 'Беспроводные наушники AeroSound X1', desc: 'Bluetooth 5.3, до 30 часов работы', url: 'product.html' },
  { title: 'Городской рюкзак UrbanPack 20 л', desc: 'Водоотталкивающая ткань, отсек для ноутбука', url: 'product.html' },
  { title: 'Термокружка ThermoKeep 450 мл', desc: 'Держит тепло до 6 часов', url: 'product.html' },
  { title: 'Портативная колонка BoomGo Mini', desc: 'Компактный корпус, защита IPX7', url: 'product.html' },
  { title: 'Пауэрбанк PowerCore 10000', desc: 'Ёмкость 10000 мАч, быстрая зарядка', url: 'product.html' },
  { title: 'Настольная лампа LumiDesk LED', desc: 'Три режима яркости, зарядка от USB', url: 'product.html' },
  { title: 'Каталог товаров', desc: 'Все товары учебного интернет-магазина', url: 'catalog.html' },
  { title: 'Контакты', desc: 'Адрес, телефон, форма обратной связи', url: 'contacts.html' }
];

if (searchBtn && searchModal) {
  searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    if (searchInput) searchInput.focus();
  });

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchModal.classList.remove('active');
      if (searchInput) searchInput.value = '';
      if (searchResults) searchResults.innerHTML = '';
    });
  }

  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) {
      searchModal.classList.remove('active');
      if (searchInput) searchInput.value = '';
      if (searchResults) searchResults.innerHTML = '';
    }
  });

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      searchResults.innerHTML = '';
      
      if (query.length < 2) return;

      const filtered = siteData.filter(item => 
        item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        searchResults.innerHTML = '<li style="padding:12px; opacity:0.7;">Ничего не найдено</li>';
      } else {
        filtered.forEach(item => {
          const li = document.createElement('li');
          li.innerHTML = `<a href="${item.url}">${item.title}</a><p>${item.desc}</p>`;
          li.addEventListener('click', () => {
            searchModal.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
          });
          searchResults.appendChild(li);
        });
      }
    });
  }
}

// ==========================================
// ДОРАБОТКА 4: Чат с поддержкой
// ==========================================
const chatBtn = document.getElementById('chat-btn');
const chatWindow = document.getElementById('chat-window');
const chatCloseBtn = document.getElementById('chat-close');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatBody = document.getElementById('chat-body');

const botReplies = [
  'Здравствуйте! Чем могу помочь?',
  'Доставка по Москве занимает 1-2 дня.',
  'Да, на все товары действует гарантия 2 года.',
  'Вы можете оформить заявку через кнопку "Заказать" в каталоге.',
  'Спасибо за обращение! Наш менеджер скоро ответит.'
];

if (chatBtn && chatWindow) {
  chatBtn.addEventListener('click', () => chatWindow.classList.toggle('active'));
  
  if (chatCloseBtn) {
    chatCloseBtn.addEventListener('click', () => chatWindow.classList.remove('active'));
  }

  if (chatForm && chatInput && chatBody) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      // Сообщение пользователя
      const userMsg = document.createElement('div');
      userMsg.className = 'chat-message user';
      userMsg.textContent = text;
      chatBody.appendChild(userMsg);
      chatInput.value = '';
      chatBody.scrollTop = chatBody.scrollHeight;

      // Ответ бота через 1 секунду
      setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-message bot';
        botMsg.textContent = botReplies[Math.floor(Math.random() * botReplies.length)];
        chatBody.appendChild(botMsg);
        chatBody.scrollTop = chatBody.scrollHeight;
      }, 1000);
    });
  }
}

// ==========================================
// ДОРАБОТКА 5: Функция показа Toast-уведомления
// ==========================================
function showToast(message) {
  // Создаем элемент, если его нет в HTML
  let toast = document.getElementById('custom-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'custom-toast';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

// ==========================================
// ПРАКТИКА 15: JavaScript basics
// ==========================================
console.log('Файл main.js подключён');
console.table(product);

// 1. Форматирование цены
function formatPrice(price) {
  return `${price} руб.`;
}

// 2. Расчёт размера скидки
function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

// 3. Расчёт итоговой цены
function calculateFinalPrice(price, discountPercent) {
  const discountValue = calculateDiscount(price, discountPercent);
  return price - discountValue;
}

// 4. Определение статуса товара
function getProductStatus(product) {
  if (product.isAvailable) {
    return 'В наличии';
  }
  return 'Нет в наличии';
}

// 5. Краткое описание товара
function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const status = getProductStatus(product);
  return `${product.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
}

const productSummary = createProductSummary(product);
console.log(productSummary);

// Безопасный вывод на страницу через textContent
const messageElement = document.querySelector('.js-message');
const productOutputElement = document.querySelector('.product-output');

if (messageElement) {
  messageElement.textContent = 'JavaScript подключён корректно.';
}

if (productOutputElement) {
  productOutputElement.textContent = productSummary;
}