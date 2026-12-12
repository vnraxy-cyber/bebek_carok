// Data menu katalog Bebek Carok. Harga adalah referensi dan perlu dikonfirmasi ke cabang Galaxy.
    const menuItems = [
      {n:"Bebek Matcha Hemat",p:33800,c:"bebek",d:"Paket bebek praktis untuk makan puas.",i:1},
      {n:"Supremacy 1",p:71000,c:"bebek",d:"Pilihan paket spesial Bebek Carok.",i:2},
      {n:"Supremacy 2",p:120000,c:"bebek",d:"Paket spesial untuk dinikmati bersama.",i:3},
      {n:"Supremacy 3",p:201000,c:"bebek",d:"Paket besar untuk momen makan ramai.",i:4},
      {n:"Ala Carte Bebek Sedang Kremes Sambal Limau",p:51300,c:"bebek",d:"Bebek dengan kremes dan sambal limau.",i:5},
      {n:"Bebek Sedang Kremes Sambal Limau",p:52700,c:"bebek",d:"Bebek, kremes renyah, dan sambal limau.",i:6},
      {n:"Bebek Jumbo Kremes Sambal Limau",p:60800,c:"bebek",d:"Porsi jumbo dengan kremes gurih.",i:7},
      {n:"Bebek Ultimate Kremes Sambal Limau",p:74300,c:"bebek",d:"Pilihan bebek spesial dengan kremes.",i:8},
      {n:"Bebek Paket Hemat",p:31100,c:"bebek",d:"Menu bebek praktis untuk santap harian.",i:9},
      {n:"Bebek Sedang Hitam",p:45900,c:"bebek",d:"Bebek dengan bumbu hitam khas Carok.",i:10},
      {n:"SPESIAL Bebek Carok Jumbo Hitam",p:62100,c:"bebek",d:"Bebek jumbo dengan racikan bumbu hitam.",i:11},
      {n:"Bebek Bakar Jumbo Carok",p:72900,c:"bebek",d:"Bebek bakar dengan bumbu khas Carok.",i:12},
      {n:"Bebek Carok Jumbo Laos",p:61500,c:"bebek",d:"Bebek jumbo dengan bumbu laos.",i:13},
      {n:"Bebek Utuh Jumbo Laos",p:259900,c:"bebek",d:"Sajian bebek utuh untuk dinikmati bersama.",i:14},
      {n:"Ala Carte Bebek Carok Jumbo Laos",p:60100,c:"bebek",d:"Menu bebek jumbo bumbu laos tanpa paket.",i:15},
      {n:"Ala Carte Bebek Carok Jumbo Hitam",p:60100,c:"bebek",d:"Menu bebek jumbo bumbu hitam tanpa paket.",i:16},
      {n:"Ayam Matcha",p:47300,c:"ayam",d:"Olahan ayam dengan racikan khas Carok.",i:17},
      {n:"Ayam Kampung Laos",p:43900,c:"ayam",d:"Ayam kampung dengan bumbu laos.",i:18},
      {n:"Ayam Carok Bumbu Hitam",p:43900,c:"ayam",d:"Ayam dengan bumbu hitam khas Madura.",i:19},
      {n:"Ayam Carok Laos",p:43900,c:"ayam",d:"Ayam berbumbu laos yang kaya rempah.",i:20},
      {n:"Nasi Putih",p:7500,c:"nasi",d:"Pelengkap hangat untuk menu pilihanmu.",i:21},
      {n:"Nasi Kecombrang",p:10800,c:"nasi",d:"Nasi dengan aroma khas kecombrang.",i:22},
      {n:"Sambal Mangga",p:8100,c:"tambahan",d:"Sambal segar dengan sentuhan mangga.",i:23},
      {n:"Bumbu Hitam",p:8100,c:"tambahan",d:"Tambahan bumbu hitam khas Bebek Carok.",i:24},
      {n:"Sambal Bawang",p:8100,c:"tambahan",d:"Sambal bawang untuk pencinta pedas.",i:25},
      {n:"Bumbu Laos",p:8100,c:"tambahan",d:"Tambahan bumbu laos aromatik.",i:26},
      {n:"Kerupuk",p:9500,c:"tambahan",d:"Pelengkap renyah untuk makanmu.",i:27},
      {n:"Cah Kangkung",p:18900,c:"tambahan",d:"Tumis kangkung sebagai pelengkap.",i:28},
      {n:"Tahu Aci",p:21600,c:"tambahan",d:"Camilan tahu aci gurih.",i:29},
      {n:"Tahu Aci Cabe Garam",p:21600,c:"tambahan",d:"Tahu aci dengan taburan cabai garam.",i:30},
      {n:"Kulit Krenyes Carok",p:10800,c:"tambahan",d:"Camilan kulit dengan tekstur renyah.",i:31},
      {n:"Martabak Ori (1 Pcs)",p:6800,c:"tambahan",d:"Martabak gurih untuk camilan.",i:32},
      {n:"Gorengan Nangka 1 Pcs",p:6800,c:"tambahan",d:"Gorengan nangka untuk teman santai.",i:33},
      {n:"Martabak Ayam (1 Pcs)",p:10800,c:"tambahan",d:"Martabak isi ayam gurih.",i:34},
      {n:"Es Susu Kurma",p:23000,c:"minuman",d:"Minuman susu kurma yang menyegarkan.",i:35},
      {n:"Es Lychee Tea",p:14900,c:"minuman",d:"Teh dingin dengan rasa leci.",i:36},
      {n:"Air Mineral",p:13500,c:"minuman",d:"Air mineral untuk menemani santapan.",i:37},
      {n:"Es Teh Tarik",p:23000,c:"minuman",d:"Teh tarik dingin dengan rasa creamy.",i:38},
      {n:"Teh Pucuk",p:13500,c:"minuman",d:"Teh siap minum.",i:39},
      {n:"Es Coklat Carok",p:16900,c:"minuman",d:"Minuman cokelat khas Carok.",i:40},
      {n:"Es Jeruk",p:18300,c:"minuman",d:"Kesegaran jeruk dingin.",i:41},
      {n:"Es Teh Jumbo",p:21000,c:"minuman",d:"Es teh ukuran jumbo untuk teman makan.",i:42},
      {n:"Es Telasan Merah",p:23000,c:"minuman",d:"Minuman segar varian telasan merah.",i:43},
      {n:"Es Timun",p:23000,c:"minuman",d:"Minuman timun yang menyegarkan.",i:44},
      {n:"Es Telasan Biruh",p:23000,c:"minuman",d:"Minuman segar varian telasan biruh.",i:45}
    ];
    const foodPhotos = [
      "photo-1544025162-d76694265947","photo-1555939594-58d7cb561ad1","photo-1515003197210-e0cd7184f8b5",
      "photo-1547592180-85f173990554","photo-1540189549336-e6e99c3679fe","photo-1512621776951-a57141f2eefd"
    ];
    const money = n => "Rp" + n.toLocaleString("id-ID");
    const grid = document.getElementById("menuGrid");
    function renderMenu(filter="all"){
      grid.innerHTML = "";
      menuItems.filter(x=>filter==="all"||x.c===filter).forEach((item,index)=>{
        const photo = foodPhotos[item.i % foodPhotos.length];
        const card = document.createElement("article");
        card.className="menu-card";
        card.innerHTML = `
          <div class="menu-image">
            <img loading="lazy" src="https://images.unsplash.com/${photo}?auto=format&fit=crop&w=650&q=78" alt="Ilustrasi sajian ${item.n}">
            <span class="menu-label">${item.c}</span>
          </div>
          <div class="menu-info">
            <h3>${item.n}</h3><p>${item.d}</p>
            <div class="menu-bottom"><span class="price">${money(item.p)}</span>
            <button class="order-mini" aria-label="Pesan ${item.n}" data-order="${item.n}">＋</button></div>
          </div>`;
        grid.appendChild(card);
      });
    }
    renderMenu();
    document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{
      document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");renderMenu(btn.dataset.filter);
    }));
    grid.addEventListener("click",e=>{
      const btn=e.target.closest("[data-order]");if(!btn)return;
      const name=btn.dataset.order;
      const text=encodeURIComponent(`Halo Bebek Carok, saya mau pesan ${name}. Apakah menu ini tersedia?`);
      window.open(`https://wa.me/6282311467624?text=${text}`,"_blank","noopener");
    });
    // Navigasi mobile
    const toggle=document.getElementById("menuToggle"),nav=document.getElementById("navLinks");
    toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open);toggle.textContent=open?"×":"☰";});
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.textContent="☰";toggle.setAttribute("aria-expanded","false");}));
    // Animasi masuk saat elemen terlihat
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
    // Galeri lightbox
    const lightbox=document.getElementById("lightbox"),lightImg=document.getElementById("lightboxImage");
    document.querySelectorAll(".gallery-item img").forEach(img=>img.addEventListener("click",()=>{lightImg.src=img.src;lightImg.alt=img.alt;lightbox.classList.add("open");}));
    function closeLightbox(){lightbox.classList.remove("open");lightImg.src="";}
    document.getElementById("lightboxClose").addEventListener("click",closeLightbox);
    lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});
    document.getElementById("year").textContent=new Date().getFullYear();
