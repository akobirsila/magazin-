    const PRODUCTS = [
      {id:1,title:'Футболка «Смелый»',price:1290,desc:'Мягкая хлопковая футболка — идеально для игр и прогулок',img:'https://cdn1.ozone.ru/s3/multimedia-m/6665521486.jpg'},
      {id:2,title:'Толстовка «Космос»',price:2490,desc:'Тёплая толстовка с капюшоном, не колется и не выцветает',img:'https://avatars.mds.yandex.net/i?id=4c6a96fa24cd3cd059754d4e94aecb65_l-10917798-images-thumbs&n=13'},
      {id:3,title:'Шорты «Драйв»',price:990,desc:'Лёгкие спортивные шорты с карманами',img:'https://avatars.mds.yandex.net/i?id=1a11650af4539e3f26dfb1c1436b11c4_l-9783932-images-thumbs&n=13'},
      {id:4,title:'Куртка дождевик',price:3890,desc:'Водонепроницаемая куртка, которая легко складывается в рюкзак',img:'https://avatars.mds.yandex.net/i?id=63b86bed93f169799b4b8225cbbc13d2_l-5192508-images-thumbs&n=13'},
      {id:5,title:'Джинсы «Ниндзя»',price:2190,desc:'Прочные джинсы с усиленными коленями',img:'https://avatars.mds.yandex.net/i?id=dd0b6db4155e7de1d68070c9576eb87b_l-5102271-images-thumbs&n=13'},
      {id:6,title:'Кепка «Пилот»',price:590,desc:'Лёгкая кепка с регулятором — подходит на лето',img:'https://all4promo.ru/upload/iblock/22f/22fd3b00cf6adb4db4b056ef04deb9d8.jpg'}
    ];

    const productsEl = document.getElementById('products');
    const cartBtn = document.getElementById('openCart');
    const cartModal = document.getElementById('cart');
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkout');

    let cart = {};

    function formatPrice(n){ return n.toLocaleString('ru-RU') + ' ₽' }

    function renderProducts(){
      productsEl.innerHTML = '';
      PRODUCTS.forEach(p=>{
        const div = document.createElement('div'); div.className='card';
        div.innerHTML = `
          <img src="${p.img}" alt="${p.title}">
          <div class="title">${p.title}</div>
          <div class="desc">${p.desc}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">
            <div class="price">${formatPrice(p.price)}</div>
            <button class="btn" onclick="addToCart(${p.id})">Добавить в корзину</button>
          </div>`;
        productsEl.appendChild(div);
      })
    }

    function addToCart(id){
      cart[id] = cart[id] ? cart[id]+1 : 1; updateCartUI();
      // маленькое дружелюбное уведомление
      alert('Добавлено в корзину — ' + PRODUCTS.find(p=>p.id===id).title);
    }

    function updateCartUI(){
      const count = Object.values(cart).reduce((a,b)=>a+b,0);
      cartBtn.textContent = `Корзина (${count})`;
      cartItemsEl.innerHTML = '';
      let total = 0;
      for(const idStr in cart){
        const id = Number(idStr); const qty = cart[id]; const p = PRODUCTS.find(x=>x.id===id);
        total += p.price * qty;
        const item = document.createElement('div'); item.className='cart-item';
        item.innerHTML = `
          <img src="${p.img}" alt="${p.title}">
          <div style="flex:1">
            <div style="font-weight:600">${p.title}</div>
            <div style="color:var(--muted);font-size:13px">${formatPrice(p.price)} • <span class="qty">${qty} шт.</span></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            <button onclick="changeQty(${id},1)" style="padding:6px;border-radius:8px;border:1px solid #eef2ff">+</button>
            <button onclick="changeQty(${id},-1)" style="padding:6px;border-radius:8px;border:1px solid #fee">−</button>
          </div>`;
        cartItemsEl.appendChild(item);
      }
      cartTotalEl.textContent = formatPrice(total);
    }

    function changeQty(id,delta){
      if(!cart[id]) return;
      cart[id] += delta;
      if(cart[id] <= 0) delete cart[id];
      updateCartUI();
    }

    cartBtn.addEventListener('click', ()=>{ cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block' });
    checkoutBtn.addEventListener('click', ()=>{
      if(Object.keys(cart).length===0){ alert('Ваша корзина пуста. Добавьте хотя бы один товар.'); return }
      // Демонстрационная логика оформления
      const summary = Object.entries(cart).map(([id,qty])=>{
        const p = PRODUCTS.find(x=>x.id===+id);
        return `${p.title} — ${qty} шт. (${formatPrice(p.price*qty)})`;
      }).join('\n');
      alert('Спасибо!\nВаш заказ: \n' + summary + '\n\nМы свяжемся с вами для подтверждения.');
      cart = {}; updateCartUI(); cartModal.style.display='none';
    });

    function scrollToCatalog(){ document.getElementById('catalog').scrollIntoView({behavior:'smooth'}) }

    // initial
    renderProducts(); updateCartUI();