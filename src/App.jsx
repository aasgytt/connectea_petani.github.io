import React, { useMemo, useRef, useState } from 'react';
import {
  LayoutDashboard, ShoppingBasket, BookOpen, Handshake, Sprout, Wallet,
  MessageCircle, Settings, Search, Bell, Plus, ArrowUpRight, ArrowDownRight,
  Leaf, Menu, X, ChevronRight, MoreHorizontal, Package, CalendarDays, RefreshCw, Home,
  TrendingUp, CircleHelp, Send, Filter, Download, CheckCircle2, Clock3,
  MapPin, Star, ShoppingCart, Trash2, Eye, BarChart3
} from 'lucide-react';

const nav = [
  { id:'dashboard', label:'Dashboard', icon:LayoutDashboard, group:'MENU UTAMA' },
  { id:'harvest', label:'Hasil Panen', icon:ShoppingBasket, group:'MENU UTAMA' },
  { id:'education', label:'Pusat Edukasi', icon:BookOpen, group:'MENU UTAMA' },
  { id:'partners', label:'Mitra & Pembeli', icon:Handshake, group:'MENU UTAMA' },
  { id:'production', label:'Produksi', icon:Sprout, group:'MANAJEMEN' },
  { id:'finance', label:'Keuangan', icon:Wallet, group:'MANAJEMEN' },
  { id:'messages', label:'Pesan', icon:MessageCircle, group:'MANAJEMEN', count:3 },
];

const initialHarvest = [
  {id:1,name:'Daun Teh Segar',type:'Pucuk halus',grade:'Grade A',stock:120,unit:'kg',price:12000,status:'Tersedia',tone:'green'},
  {id:2,name:'Daun Teh Segar',type:'Pucuk sedang',grade:'Grade B',stock:85,unit:'kg',price:9500,status:'Tersedia',tone:'dark'},
  {id:3,name:'Pucuk Teh Pilihan',type:'Pucuk premium',grade:'Grade A',stock:210,unit:'kg',price:14000,status:'Menunggu',tone:'lime'},
];

const money = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);

function App(){
  const [page,setPage] = useState('dashboard');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [mobileMore,setMobileMore] = useState(false);
  const [selectedProduct,setSelectedProduct] = useState(null);
  const [refreshing,setRefreshing] = useState(false);
  const touchStartY = useRef(0);
  const [search,setSearch] = useState('');
  const [harvest,setHarvest] = useState(initialHarvest);
  const [showAdd,setShowAdd] = useState(false);
  const [toast,setToast] = useState('');
  const [newItem,setNewItem] = useState({name:'',type:'Daun teh segar',stock:'',price:''});
  const [messages,setMessages] = useState([
    {from:'buyer',text:'Halo, apakah Teh Hijau Premium masih tersedia?',time:'09.12'},
    {from:'me',text:'Halo! Masih tersedia. Stok saat ini 120 kg.',time:'09.15'},
    {from:'buyer',text:'Baik, kami tertarik untuk mengambil sampel terlebih dahulu.',time:'09.17'}
  ]);
  const [messageText,setMessageText] = useState('');
  const [selectedPartner,setSelectedPartner] = useState('PT Aroma Nusantara');

  const notify = (msg) => { setToast(msg); window.setTimeout(()=>setToast(''),2600); };
  const handlePullStart = (e) => { touchStartY.current = e.touches?.[0]?.clientY || 0; };
  const handlePullEnd = (e) => {
    const endY = e.changedTouches?.[0]?.clientY || 0;
    if (touchStartY.current < 90 && endY - touchStartY.current > 105 && window.scrollY <= 2 && !refreshing) {
      setRefreshing(true);
      window.setTimeout(() => window.location.reload(), 500);
    }
    touchStartY.current = 0;
  };
  const filteredHarvest = useMemo(()=>harvest.filter(x=>x.name.toLowerCase().includes(search.toLowerCase())),[harvest,search]);

  const addHarvest = (e) => {
    e.preventDefault();
    if(!newItem.name || !newItem.stock || !newItem.price) return;
    setHarvest([{id:Date.now(),name:newItem.name,type:newItem.type,grade:'Grade A',stock:Number(newItem.stock),unit:'kg',price:Number(newItem.price),status:'Tersedia',tone:'green'},...harvest]);
    setNewItem({name:'',type:'Daun teh segar',stock:'',price:''});
    setShowAdd(false); notify('Produk panen berhasil ditambahkan.');
  };
  const sendMessage = (e) => {
    e.preventDefault(); if(!messageText.trim()) return;
    setMessages([...messages,{from:'me',text:messageText,time:'Baru saja'}]); setMessageText('');
  };

  const current = nav.find(n=>n.id===page);
  return <div className="app-shell">
    <aside className={`sidebar glass ${mobileOpen?'mobile-open':''}`}>
      <div className="brand">
        <div className="brand-mark"><Leaf size={22}/></div>
        <div><div className="brand-name">connectea<span>.</span></div><div className="brand-sub">TEA FARMER PLATFORM</div></div>
        <button className="mobile-close icon-btn" onClick={()=>setMobileOpen(false)}><X size={18}/></button>
      </div>
      <div className="profile-mini">
        <div className="avatar">SP</div>
        <div className="profile-copy"><b>Surya Perkasa</b><span>Petani Teh · Bandung</span></div>
        <span className="online-dot"/>
      </div>
      <nav className="side-nav">
        <div className="nav-label">MENU UTAMA</div>
        {nav.filter(n=>n.group==='MENU UTAMA').map(n=><NavItem key={n.id} item={n} active={page===n.id} onClick={()=>{setPage(n.id);setMobileOpen(false)}}/> )}
        <div className="nav-label second">MANAJEMEN</div>
        {nav.filter(n=>n.group==='MANAJEMEN').map(n=><NavItem key={n.id} item={n} active={page===n.id} onClick={()=>{setPage(n.id);setMobileOpen(false)}}/> )}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Butuh bantuan?</b><p>Tim CONNECTEA siap membantu perjalanan usahamu.</p><button onClick={()=>notify('Pusat bantuan akan segera tersedia.')}>Hubungi kami <ArrowUpRight size={13}/></button></div>
        <button className="settings-link" onClick={()=>notify('Pengaturan akun dibuka.') }><Settings size={17}/> Pengaturan <ChevronRight size={15}/></button>
        <div className="sidebar-foot">© 2026 CONNECTEA TEAM</div>
      </div>
    </aside>

    {mobileOpen && <div className="scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar">
        <div className="top-left"><button className="mobile-menu icon-btn" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{current?.label || 'Dashboard'}</b></div></div>
        <div className="top-actions">
          <div className="date-chip"><CalendarDays size={15}/> Senin, 22 Desember 2026</div>
          <button className="icon-btn notification" onClick={()=>notify('Tidak ada notifikasi baru.')}><Bell size={18}/><i/></button>
          <div className="top-avatar">SP</div>
        </div>
      </header>
      <div className="page-content" onTouchStart={handlePullStart} onTouchEnd={handlePullEnd}>
        {refreshing && <div className="pull-refresh-indicator"><RefreshCw size={16} className="spin"/> Memuat ulang CONNECTEA...</div>}
        {page==='dashboard' && <Dashboard setPage={setPage} harvest={harvest} notify={notify}/>}
        {page==='harvest' && <Harvest harvest={filteredHarvest} search={search} setSearch={setSearch} onAdd={()=>setShowAdd(true)} notify={notify} onSelectProduct={setSelectedProduct}/>}
        {page==='education' && <Education notify={notify}/>}
        {page==='partners' && <Partners notify={notify} setPage={setPage} setSelectedPartner={setSelectedPartner}/>}
        {page==='production' && <Production notify={notify}/>}
        {page==='finance' && <Finance notify={notify}/>}
        {page==='messages' && <Messages messages={messages} messageText={messageText} setMessageText={setMessageText} sendMessage={sendMessage} selectedPartner={selectedPartner} setSelectedPartner={setSelectedPartner}/>}
      </div>
    </main>

    <nav className="mobile-bottom-nav" aria-label="Navigasi utama">
      {[{id:'dashboard',label:'Beranda',icon:Home},{id:'harvest',label:'Panen',icon:ShoppingBasket},{id:'education',label:'Edukasi',icon:BookOpen},{id:'messages',label:'Pesan',icon:MessageCircle},{id:'finance',label:'Keuangan',icon:Wallet},{id:'more',label:'Lainnya',icon:MoreHorizontal}].map(item=>{const Icon=item.icon;return <button key={item.id} className={page===item.id?'active':''} onClick={()=>{if(item.id==='more'){setMobileMore(true);return;}setPage(item.id);window.scrollTo({top:0,behavior:'smooth'});}}><Icon size={18}/><span>{item.label}</span>{item.id==='messages'&&<i className="nav-dot"/>}</button>})}
    </nav>
    <button className="mobile-more-trigger" onClick={()=>setMobileMore(true)} aria-label="Menu lainnya"><MoreHorizontal size={18}/></button>
    {mobileMore && <div className="sheet-backdrop" onClick={()=>setMobileMore(false)}><section className="mobile-sheet quick-sheet" onClick={e=>e.stopPropagation()}><div className="sheet-handle"/><div className="sheet-title-row"><div><span className="eyebrow">MENU CONNECTEA</span><h3>Fitur lainnya</h3></div><button className="icon-btn" onClick={()=>setMobileMore(false)}><X size={18}/></button></div><div className="quick-menu-grid">{[{id:'partners',label:'Mitra & pembeli',icon:Handshake},{id:'production',label:'Produksi kebun',icon:Sprout}].map(item=>{const Icon=item.icon;return <button key={item.id} onClick={()=>{setPage(item.id);setMobileMore(false);window.scrollTo({top:0,behavior:'smooth'});}}><span><Icon size={20}/></span>{item.label}<ChevronRight size={16}/></button>})}<button onClick={()=>{notify('Pengaturan akun dibuka.');setMobileMore(false)}}><span><Settings size={20}/></span>Pengaturan akun<ChevronRight size={16}/></button></div></section></div>}
    {selectedProduct && <div className="sheet-backdrop" onClick={()=>setSelectedProduct(null)}><section className="mobile-sheet product-sheet" onClick={e=>e.stopPropagation()}><div className="sheet-handle"/><div className="sheet-title-row"><div><span className="eyebrow">DETAIL HASIL PANEN</span><h3>{selectedProduct.name}</h3></div><button className="icon-btn" onClick={()=>setSelectedProduct(null)}><X size={18}/></button></div><div className="product-sheet-hero"><ProductThumb tone={selectedProduct.tone}/><div><b>{selectedProduct.grade} · {selectedProduct.type}</b><span className={`status ${selectedProduct.status==='Tersedia'?'available':'pending'}`}><i/>{selectedProduct.status}</span></div></div><div className="product-sheet-stats"><div><span>Stok tersedia</span><b>{selectedProduct.stock} kg</b></div><div><span>Harga penawaran/kg</span><b>{money(selectedProduct.price)}</b></div><div><span>Estimasi nilai stok</span><b>{money(selectedProduct.stock*selectedProduct.price)}</b></div></div><button className="btn-primary sheet-full-btn" onClick={()=>{setSelectedProduct(null);notify('Detail produk siap diperbarui.');}}>Kelola produk <ArrowUpRight size={16}/></button></section></div>}

    {showAdd && <div className="modal-backdrop" onClick={()=>setShowAdd(false)}><form className="modal glass" onSubmit={addHarvest} onClick={e=>e.stopPropagation()}>
      <div className="modal-head"><div><span className="eyebrow">KATALOG PRODUK</span><h2>Tambah hasil panen</h2><p>Lengkapi informasi produk yang ingin kamu tawarkan.</p></div><button type="button" className="icon-btn" onClick={()=>setShowAdd(false)}><X size={19}/></button></div>
      <label>Nama produk<input required value={newItem.name} onChange={e=>setNewItem({...newItem,name:e.target.value})} placeholder="Contoh: Teh Putih Premium"/></label>
      <label>Jenis teh<select value={newItem.type} onChange={e=>setNewItem({...newItem,type:e.target.value})}><option>Daun teh segar</option><option>Pucuk halus</option><option>Pucuk sedang</option><option>Pucuk premium</option></select></label>
      <div className="form-row"><label>Stok (kg)<input required type="number" min="1" value={newItem.stock} onChange={e=>setNewItem({...newItem,stock:e.target.value})} placeholder="100"/></label><label>Harga per kg (Rp)<input required type="number" min="1" value={newItem.price} onChange={e=>setNewItem({...newItem,price:e.target.value})} placeholder="75000"/></label></div>
      <div className="modal-actions"><button type="button" className="btn-soft" onClick={()=>setShowAdd(false)}>Batal</button><button className="btn-primary"><Plus size={16}/> Simpan produk</button></div>
    </form></div>}
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>
}

function NavItem({item,active,onClick}){const Icon=item.icon;return <button className={`nav-item ${active?'active':''}`} onClick={onClick}><Icon size={18}/><span>{item.label}</span>{item.count&&<em>{item.count}</em>}</button>}
function PageHeading({eyebrow,title,desc,action}){return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action}</div>}
function Dashboard({setPage,harvest,notify}){
  return <><PageHeading eyebrow="SENIN, 22 DESEMBER 2026" title={<>Selamat pagi, Pak Surya <span className="wave">✳</span></>} desc="Mari lihat perkembangan kebun dan usaha tehmu hari ini." action={<button className="btn-primary" onClick={()=>setPage('harvest')}><Plus size={17}/> Tambah produk</button>}/>
    <section className="welcome-banner">
      <div className="banner-copy"><span className="banner-tag"><Leaf size={13}/> CONNECTEA GROWING WITH YOU</span><h2>Setiap pucuk punya<br/><i>peluang untuk tumbuh.</i></h2><p>Kelola hasil panen, temukan pembeli, dan kembangkan usaha tehmu dalam satu ruang.</p><button className="banner-btn" onClick={()=>setPage('education')}>Jelajahi edukasi <ArrowUpRight size={15}/></button></div>
      <div className="banner-art"><div className="sun-orb"/><div className="leaf-shape leaf-one"/><div className="leaf-shape leaf-two"/><div className="leaf-shape leaf-three"/><div className="art-caption">GROW<br/>NATURALLY</div></div>
    </section>
    <div className="stats-grid">
      <StatCard label="Total penjualan" value="Rp 8,4 jt" change="+12,8%" up note="dibanding bulan lalu" icon={TrendingUp} color="mint"/>
      <StatCard label="Produk terdaftar" value={String(harvest.length).padStart(2,'0')} change="+2 produk" up note="di katalog panen" icon={Package} color="sage"/>
      <StatCard label="Total stok panen" value="415 kg" change="80%" up note="dari target bulanan" icon={Sprout} color="lime"/>
      <StatCard label="Mitra aktif" value="08" change="+3 mitra" up note="terhubung denganmu" icon={Handshake} color="peach"/>
    </div>
    <div className="content-grid">
      <section className="panel glass wide-panel"><div className="panel-head"><div><div className="eyebrow">RINGKASAN USAHA</div><h3>Performa penjualan</h3></div><button className="select-chip" onClick={()=>notify('Rentang waktu: 6 bulan terakhir')}>6 bulan terakhir <ChevronRight size={14}/></button></div>
        <div className="chart-summary"><div><strong>Rp 8.420.000</strong><span><i className="positive"><ArrowUpRight size={13}/> 12,8%</i> dari periode sebelumnya</span></div><div className="chart-legend"><span><i/> Penjualan</span><span><i className="legend-muted"/> Target</span></div></div>
        <SalesChart/>
      </section>
      <section className="panel glass activity-panel"><div className="panel-head"><div><div className="eyebrow">AKTIVITAS</div><h3>Aktivitas terbaru</h3></div><button className="dots" onClick={()=>notify('Semua aktivitas ditampilkan.')}><MoreHorizontal size={19}/></button></div>
        <Activity icon={ShoppingCart} title="Pesanan baru masuk" desc="PT Aroma Nusantara · 25 kg" time="10 menit lalu" color="mint"/>
        <Activity icon={Wallet} title="Pembayaran diterima" desc="Rp 1.250.000 · Teh Hijau" time="2 jam lalu" color="peach"/>
        <Activity icon={Package} title="Stok diperbarui" desc="Teh Hitam Orthodox · +15 kg" time="Kemarin" color="sage"/>
        <button className="text-link" onClick={()=>setPage('messages')}>Lihat semua aktivitas <ArrowUpRight size={14}/></button>
      </section>
    </div>
    <div className="content-grid lower-grid">
      <section className="panel glass"><div className="panel-head"><div><div className="eyebrow">KATALOG PANEN</div><h3>Produk unggulanmu</h3></div><button className="text-link" onClick={()=>setPage('harvest')}>Lihat semua <ArrowUpRight size={14}/></button></div><div className="mini-products">{harvest.slice(0,3).map(p=><div className="mini-product" key={p.id}><ProductThumb tone={p.tone}/><div className="mini-product-info"><b>{p.name}</b><span>{p.grade} · {p.stock} kg tersedia</span></div><strong>{money(p.price)}<small>/kg</small></strong></div>)}</div></section>
      <section className="panel glass insight-panel"><div className="insight-icon"><Sprout size={20}/></div><div><div className="eyebrow">TIPS HARI INI</div><h3>Rawat kualitas pucuk teh</h3><p>Pemetikan dua daun dan satu pucuk membantu menjaga mutu bahan baku teh.</p><button className="text-link" onClick={()=>setPage('education')}>Baca selengkapnya <ArrowUpRight size={14}/></button></div></section>
    </div>
  </>
}
function StatCard({label,value,change,note,icon:Icon,color}){return <div className="stat-card glass"><div className={`stat-icon ${color}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-foot"><span className="stat-change"><ArrowUpRight size={13}/>{change}</span><span>{note}</span></div></div>}
function SalesChart(){let vals=[34,48,42,63,56,76,67,88,72,96,82,100];return <div className="chart-wrap"><div className="chart-y"><span>10 jt</span><span>7,5 jt</span><span>5 jt</span><span>2,5 jt</span><span>0</span></div><div className="chart-main"><div className="chart-lines"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 700 190" preserveAspectRatio="none" className="chart-svg"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8eae78" stopOpacity=".34"/><stop offset="100%" stopColor="#8eae78" stopOpacity="0"/></linearGradient></defs><path d={`M ${vals.map((v,i)=>`${i*63},${170-v*1.45}`).join(' L ')} L 693,190 L 0,190 Z`} fill="url(#area)"/><polyline points={vals.map((v,i)=>`${i*63},${170-v*1.45}`).join(' ')} fill="none" stroke="#73945e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>{vals.map((v,i)=><circle key={i} cx={i*63} cy={170-v*1.45} r="3.5" fill="#fff" stroke="#73945e" strokeWidth="2"/>)}</svg><div className="chart-x">{['Jul','Agu','Sep','Okt','Nov','Des'].map(m=><span key={m}>{m}</span>)}</div></div></div>}
function Activity({icon:Icon,title,desc,time,color}){return <div className="activity-row"><div className={`activity-icon ${color}`}><Icon size={16}/></div><div className="activity-copy"><b>{title}</b><span>{desc}</span><small>{time}</small></div></div>}
function ProductThumb({tone='green'}){return <div className={`product-thumb ${tone}`}><Leaf size={23}/><span>TEA</span></div>}

function Harvest({harvest,search,setSearch,onAdd,notify,onSelectProduct}){return <><PageHeading eyebrow="KATALOG HASIL PANEN" title="Hasil panen" desc="Kelola stok daun teh segar dan tampilkan hasil kebun kepada calon pembeli." action={<button className="btn-primary" onClick={onAdd}><Plus size={17}/> Tambah panen</button>}/>
  <div className="harvest-overview"><div className="overview-tile glass"><span>Total produk</span><b>{harvest.length} <small>produk</small></b></div><div className="overview-tile glass"><span>Total stok tersedia</span><b>{harvest.reduce((a,b)=>a+b.stock,0)} <small>kg</small></b></div><div className="overview-tile glass"><span>Estimasi nilai stok</span><b>{money(harvest.reduce((a,b)=>a+b.stock*b.price,0))}</b></div></div>
  <section className="panel glass table-panel"><div className="table-toolbar"><div><h3>Daftar hasil panen</h3><p>Pilih produk untuk melihat detail stok dan harga penawaran.</p></div><div className="toolbar-actions"><div className="search-box"><Search size={16}/><input placeholder="Cari hasil panen..." value={search} onChange={e=>setSearch(e.target.value)}/></div><button className="btn-soft" onClick={()=>notify('Filter hasil panen: semua status.')}><Filter size={15}/> Filter</button></div></div>
  <div className="mobile-product-list">{harvest.map(p=><button className="mobile-product-card" key={p.id} onClick={()=>onSelectProduct(p)}><ProductThumb tone={p.tone}/><span className="mobile-product-copy"><b>{p.name}</b><small>{p.grade} · {p.type}</small><strong>{money(p.price)}<small> / kg</small></strong></span><span className="mobile-product-side"><b>{p.stock} kg</b><span className={`status ${p.status==='Tersedia'?'available':'pending'}`}><i/>{p.status}</span><ChevronRight size={16}/></span></button>)}</div>
  <div className="table-scroll desktop-product-table"><table><thead><tr><th>PRODUK</th><th>KATEGORI</th><th>STOK</th><th>HARGA / KG</th><th>STATUS</th><th></th></tr></thead><tbody>{harvest.map(p=><tr key={p.id} onClick={()=>onSelectProduct(p)}><td><div className="table-product"><ProductThumb tone={p.tone}/><div><b>{p.name}</b><small>{p.grade}</small></div></div></td><td>{p.type}</td><td><b>{p.stock} kg</b></td><td><b>{money(p.price)}</b></td><td><span className={`status ${p.status==='Tersedia'?'available':'pending'}`}><i/>{p.status}</span></td><td><button className="dots" onClick={e=>{e.stopPropagation();onSelectProduct(p)}}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{harvest.length===0&&<div className="empty-state">Produk tidak ditemukan.</div>}</div>
  <div className="table-bottom"><span>Menampilkan {harvest.length} produk</span><button className="text-link" onClick={()=>notify('Data hasil panen siap diekspor pada versi berikutnya.')}><Download size={14}/> Ekspor data</button></div></section>
</>}
function Education({notify}){const articles=[['Budidaya','Panduan pemangkasan tanaman teh agar produktif','6 menit baca','leaf'],['Pascapanen','Menjaga kualitas pucuk setelah proses pemetikan','8 menit baca','tea'],['Bisnis','Cara menentukan harga jual hasil panen teh','5 menit baca','business'],['Budidaya','Mengenali hama dan penyakit pada tanaman teh','7 menit baca','leaf'],['Pascapanen','Teknik penyimpanan daun teh yang tepat','4 menit baca','tea'],['Bisnis','Membangun hubungan jangka panjang dengan pembeli','6 menit baca','business']];return <><PageHeading eyebrow="BELAJAR & BERTUMBUH" title="Pusat edukasi" desc="Pengetahuan praktis untuk meningkatkan kualitas kebun dan nilai jual hasil panen." action={<button className="btn-soft" onClick={()=>notify('Semua materi edukasi ditampilkan.')}><BookOpen size={16}/> Materi tersimpan</button>}/><div className="education-feature"><div><span className="banner-tag"><BookOpen size={13}/> PILIHAN MINGGU INI</span><h2>Panen berkualitas<br/><i>dimulai dari kebun.</i></h2><p>Pelajari praktik budidaya dan pascapanen untuk menghasilkan teh dengan mutu yang konsisten.</p><button className="banner-btn" onClick={()=>notify('Materi pilihan dibuka.')}>Mulai belajar <ArrowUpRight size={15}/></button></div><div className="education-art"><div className="edu-circle"><Sprout size={76}/></div><span>GROW YOUR<br/>KNOWLEDGE</span></div></div><div className="section-title"><div><div className="eyebrow">PERPUSTAKAAN MATERI</div><h3>Jelajahi pengetahuan</h3></div><button className="btn-soft" onClick={()=>notify('Kategori: semua materi.')}><Filter size={15}/> Kategori</button></div><div className="article-grid">{articles.map((a,i)=><article className="article-card glass" key={i}><div className={`article-art art-${a[3]}`}><span>{a[0]}</span><Leaf size={38}/></div><div className="article-body"><div className="article-meta"><span>{a[0]}</span><small>{a[2]}</small></div><h3>{a[1]}</h3><button className="text-link" onClick={()=>notify('Materi edukasi dibuka.')}>Baca materi <ArrowUpRight size={14}/></button></div></article>)}</div></>}
function Partners({notify,setPage,setSelectedPartner}){const list=[['PT Aroma Nusantara','Distributor · Bandung','Membutuhkan teh hijau premium','AN','4.9'],['CV Teh Lestari','Pengolah teh · Garut','Mencari pasokan daun teh segar','TL','4.8'],['Kedai Rasa Bumi','Retail · Jakarta','Tertarik produk teh artisan','RB','4.7']];return <><PageHeading eyebrow="JARINGAN USAHA" title="Mitra & pembeli" desc="Bangun koneksi dengan distributor, pengolah, dan pelaku usaha teh." action={<button className="btn-primary" onClick={()=>notify('Formulir pendaftaran mitra dibuka.')}><Plus size={17}/> Temukan mitra</button>}/><div className="partner-highlight glass"><div className="partner-highlight-icon"><Handshake size={26}/></div><div><div className="eyebrow">PELUANG KOLABORASI</div><h2>Perluas pasar, tumbuhkan peluang.</h2><p>Temukan mitra yang sesuai dengan kapasitas dan kualitas hasil panenmu.</p></div><div className="partner-highlight-number"><b>24</b><span>mitra terverifikasi</span></div></div><div className="section-title"><div><div className="eyebrow">REKOMENDASI UNTUKMU</div><h3>Mitra potensial</h3></div><button className="btn-soft" onClick={()=>notify('Menampilkan seluruh mitra.')}><Filter size={15}/> Filter</button></div><div className="partner-grid">{list.map((p,i)=><div className="partner-card glass" key={p[0]}><div className="partner-card-top"><div className={`partner-logo logo-${i}`}>{p[3]}</div><span className="verified"><CheckCircle2 size={13}/> Terverifikasi</span></div><h3>{p[0]}</h3><span className="partner-type">{p[1]}</span><div className="partner-rating"><Star size={14} fill="currentColor"/> {p[4]} <span>·</span> <span>Profil mitra</span></div><div className="partner-need"><span>KEBUTUHAN</span><b>{p[2]}</b></div><button className="btn-outline" onClick={()=>{setSelectedPartner(p[0]);setPage('messages')}}><MessageCircle size={15}/> Hubungi mitra</button></div>)}</div></>}
function Production({notify}){return <><PageHeading eyebrow="OPERASIONAL KEBUN" title="Manajemen produksi" desc="Pantau aktivitas kebun dan rencanakan produksi agar lebih terukur." action={<button className="btn-primary" onClick={()=>notify('Form aktivitas produksi dibuka.')}><Plus size={17}/> Catat aktivitas</button>}/><div className="production-summary"><div className="production-card glass"><div className="stat-icon mint"><Sprout size={19}/></div><span>Luas lahan terkelola</span><b>2,5 <small>hektare</small></b><small className="muted">Kebun Cisarua, Bandung</small></div><div className="production-card glass"><div className="stat-icon sage"><Package size={19}/></div><span>Target panen bulan ini</span><b>520 <small>kg</small></b><div className="progress"><i style={{width:'80%'}}/></div><small className="muted">415 kg tercapai · 80%</small></div><div className="production-card glass"><div className="stat-icon lime"><CalendarDays size={19}/></div><span>Jadwal panen berikutnya</span><b>26 <small>Desember 2026</small></b><small className="muted">Blok kebun A · Pemetikan pagi</small></div></div><div className="content-grid"><section className="panel glass"><div className="panel-head"><div><div className="eyebrow">JADWAL KEBUN</div><h3>Agenda produksi</h3></div><button className="dots" onClick={()=>notify('Kalender produksi dibuka.')}><MoreHorizontal size={18}/></button></div>{[['22 Des','Pemupukan organik','Blok A · 07.00 WIB','done'],['24 Des','Pemeriksaan kualitas pucuk','Blok B · 08.00 WIB','upcoming'],['26 Des','Pemetikan daun teh','Blok A · 06.30 WIB','upcoming'],['29 Des','Sortasi dan penimbangan','Rumah produksi · 09.00 WIB','upcoming']].map((x,i)=><div className="agenda-row" key={i}><div className="agenda-date"><b>{x[0].split(' ')[0]}</b><span>{x[0].split(' ')[1]}</span></div><div><b>{x[1]}</b><small>{x[2]}</small></div><span className={`agenda-status ${x[3]}`}>{x[3]==='done'?'Selesai':'Terjadwal'}</span></div>)}</section><section className="panel glass"><div className="eyebrow">CATATAN KEBUN</div><h3>Perhatian minggu ini</h3><div className="note-card"><Leaf size={17}/><div><b>Pantau kelembapan tanah</b><p>Pastikan drainase tetap baik setelah hujan untuk menjaga kondisi akar.</p></div></div><div className="note-card"><Clock3 size={17}/><div><b>Konsistensi waktu petik</b><p>Jadwalkan pemetikan pada pagi hari agar kesegaran pucuk terjaga.</p></div></div></section></div></>}
function Finance({notify}){return <><PageHeading eyebrow="KEUANGAN USAHA" title="Keuangan" desc="Catat pemasukan dan pengeluaran agar arus kas usaha lebih terkontrol." action={<button className="btn-primary" onClick={()=>notify('Form transaksi baru dibuka.')}><Plus size={17}/> Tambah transaksi</button>}/><div className="finance-cards"><div className="finance-card glass"><span>Total pemasukan</span><b>{money(12450000)}</b><small className="positive"><ArrowUpRight size={13}/> 18,2% dari bulan lalu</small></div><div className="finance-card glass"><span>Total pengeluaran</span><b>{money(4030000)}</b><small className="negative"><ArrowDownRight size={13}/> 4,5% dari bulan lalu</small></div><div className="finance-card dark-finance"><span>Saldo bersih</span><b>{money(8420000)}</b><small><TrendingUp size={13}/> Kondisi usaha positif</small><div className="finance-decoration"><Leaf size={82}/></div></div></div><div className="content-grid"><section className="panel glass"><div className="panel-head"><div><div className="eyebrow">TRANSAKSI TERBARU</div><h3>Riwayat keuangan</h3></div><button className="btn-soft" onClick={()=>notify('Laporan keuangan diunduh.')}><Download size={14}/> Laporan</button></div>{[['Penjualan Teh Hijau','22 Des 2026','+ Rp 2.125.000','in'],['Pembelian pupuk organik','20 Des 2026','- Rp 750.000','out'],['Penjualan Teh Hitam','18 Des 2026','+ Rp 1.500.000','in'],['Biaya tenaga pemetik','17 Des 2026','- Rp 900.000','out']].map((x,i)=><div className="transaction-row" key={i}><div className={`transaction-icon ${x[3]}`}><Wallet size={17}/></div><div><b>{x[0]}</b><small>{x[1]}</small></div><strong className={x[3]}>{x[2]}</strong></div>)}</section><section className="panel glass"><div className="eyebrow">ALOKASI PENGELUARAN</div><h3>Ke mana uang digunakan?</h3><div className="allocation"><div className="donut"><div><b>100%</b><span>Pengeluaran</span></div></div><div className="allocation-legend"><span><i className="a1"/> Operasional <b>45%</b></span><span><i className="a2"/> Tenaga kerja <b>30%</b></span><span><i className="a3"/> Perawatan <b>25%</b></span></div></div></section></div></>}
function Messages({messages,messageText,setMessageText,sendMessage,selectedPartner,setSelectedPartner}){const chats=['PT Aroma Nusantara','CV Teh Lestari','Kedai Rasa Bumi'];return <><PageHeading eyebrow="KOMUNIKASI" title="Pesan" desc="Diskusikan produk, kebutuhan pasokan, dan peluang kerja sama dengan mitra."/><div className="messages-layout glass"><aside className="chat-list"><div className="chat-list-head"><h3>Percakapan</h3><button className="icon-btn"><Plus size={17}/></button></div><div className="search-box chat-search"><Search size={15}/><input placeholder="Cari percakapan..."/></div>{chats.map((c,i)=><button className={`chat-contact ${selectedPartner===c?'selected':''}`} key={c} onClick={()=>setSelectedPartner(c)}><div className={`chat-avatar chat-${i}`}>{['AN','TL','RB'][i]}</div><div><b>{c}</b><span>{['Apakah produk masih tersedia?','Terima kasih atas informasinya.','Kami ingin melihat katalog.'][i]}</span></div>{i===0&&<i className="unread"/>}</button>)}</aside><section className="chat-window"><div className="chat-header"><div className="chat-avatar chat-0">{selectedPartner.slice(0,2).toUpperCase()}</div><div><b>{selectedPartner}</b><span><i/> Aktif sekarang</span></div><button className="icon-btn"><MoreHorizontal size={19}/></button></div><div className="chat-date">HARI INI · 22 DESEMBER 2026</div><div className="chat-messages">{messages.map((m,i)=><div className={`message ${m.from==='me'?'mine':''}`} key={i}><div>{m.text}</div><small>{m.time}</small></div>)}</div><form className="chat-compose" onSubmit={sendMessage}><input value={messageText} onChange={e=>setMessageText(e.target.value)} placeholder="Tulis pesan untuk mitra..."/><button className="send-btn"><Send size={17}/></button></form></section></div></>}
export default App;