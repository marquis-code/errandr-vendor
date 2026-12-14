<template>
  <div class="vendor-page">
    <header class="v-nav-wrap">
      <nav class="v-nav">
        <NuxtLink to="/" class="v-brand"><img src="@/assets/img/logo-light-white.png" alt="Erranders" /></NuxtLink>
        <div class="v-nav-links">
          <a href="#features">Features</a>
          <a href="#stories">Success Stories</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
        <div class="v-nav-actions">
          <NuxtLink to="/auth/login" class="v-login">Log In</NuxtLink>
          <NuxtLink to="/auth/register" class="v-nav-cta">Start Free <ArrowRight class="h-4 w-4" /></NuxtLink>
          <button type="button" class="v-burger" aria-label="Open menu" @click="mobileNav = !mobileNav"><Menu class="h-5 w-5" /></button>
        </div>
      </nav>
      <Teleport to="body">
        <Transition name="vm-fade">
          <div v-if="mobileNav" class="vm-shell">
            <div class="vm-glow" aria-hidden="true" />
            <header class="vm-top">
              <NuxtLink to="/" class="vm-logo" @click="mobileNav = false"><img src="@/assets/img/logo-light-white.png" alt="Erranders" /></NuxtLink>
              <button type="button" class="vm-close" aria-label="Close menu" @click="mobileNav = false"><X class="h-5 w-5" /></button>
            </header>

            <div v-if="isLoggedIn" class="vm-user">
              <span class="vm-avatar">{{ vendorInitial }}</span>
              <div><small>SIGNED IN AS VENDOR</small><h2>{{ vendorName }}</h2><p>{{ user?.email }}</p></div>
            </div>
            <div v-else class="vm-guest">
              <span class="vm-kicker">VENDOR ACCESS</span>
              <h2>Sell where<br />students <em>already are.</em></h2>
              <p>Launch your campus store, manage orders and get paid straight to your bank.</p>
              <div><NuxtLink to="/auth/register" class="vm-primary" @click="mobileNav = false">Start Free <ArrowRight class="h-4 w-4" /></NuxtLink><NuxtLink to="/auth/login" class="vm-secondary" @click="mobileNav = false">Log in</NuxtLink></div>
            </div>

            <NuxtLink v-if="isLoggedIn" to="/dashboard" class="vm-dashboard" @click="mobileNav = false">Open Vendor Dashboard <ArrowRight class="h-4 w-4" /></NuxtLink>

            <nav class="vm-links">
              <p>EXPLORE</p>
              <a href="#features" @click="mobileNav = false"><span><Zap class="h-4 w-4" /> Features</span><ChevronRight class="h-4 w-4" /></a>
              <a href="#stories" @click="mobileNav = false"><span><Quote class="h-4 w-4" /> Success Stories</span><ChevronRight class="h-4 w-4" /></a>
              <a href="#faq" @click="mobileNav = false"><span><ClipboardList class="h-4 w-4" /> FAQ</span><ChevronRight class="h-4 w-4" /></a>
              <a href="#contact" @click="mobileNav = false"><span><Store class="h-4 w-4" /> Contact</span><ChevronRight class="h-4 w-4" /></a>
            </nav>

            <div v-if="isLoggedIn" class="vm-quick">
              <NuxtLink to="/dashboard/orders" @click="mobileNav = false"><ClipboardList class="h-4 w-4" /> Orders</NuxtLink>
              <NuxtLink to="/dashboard/wallet" @click="mobileNav = false"><Wallet class="h-4 w-4" /> Wallet</NuxtLink>
              <NuxtLink to="/dashboard/chats" @click="mobileNav = false"><MessageSquare class="h-4 w-4" /> Chats</NuxtLink>
              <NuxtLink to="/dashboard/settings" @click="mobileNav = false"><Settings class="h-4 w-4" /> Settings</NuxtLink>
            </div>

            <footer class="vm-footer">
              <p><span /> Erranders Vendor Network</p>
              <button v-if="isLoggedIn" type="button" @click="logoutVendor"><LogOut class="h-4 w-4" /> Log out</button>
              <NuxtLink v-else to="/auth/login" @click="mobileNav = false">Already a vendor? <ArrowRight class="h-4 w-4" /></NuxtLink>
            </footer>
          </div>
        </Transition>
      </Teleport>
    </header>

    <main>
      <section class="v-hero">
        <div class="v-hero-inner">
          <div class="v-hero-copy">
            <div class="v-active"><span /> Active at UNILAG, LASU, YABATECH &amp; Beyond</div>
            <h1>Erranders for<br /><em>Vendors.</em></h1>
            <h2>Sell to 30,000+ students on campus, sharp sharp.</h2>
            <p>Whether you cook hot meals, sell essentials, or offer services (nail tech, laundry, repairs), verified student Errand Ninjas deliver straight to hostel rooms with instant bank payouts.</p>
            <div class="v-actions">
              <NuxtLink to="/auth/register" class="v-btn is-orange">Launch Free Campus Store <ArrowUpRight class="h-4 w-4" /></NuxtLink>
              <a href="#calculator" class="v-btn is-dark">Calculate Your Earnings <ArrowUpRight class="h-4 w-4" /></a>
            </div>
            <ul class="v-checks">
              <li><CheckCircle2 /> Ninjas handle all deliveries</li>
              <li><CheckCircle2 /> Food, retail &amp; student services</li>
              <li><CheckCircle2 /> Instant escrow bank payouts</li>
            </ul>
          </div>

          <div class="v-hero-art">
            <div class="v-awning" aria-hidden="true" />
            <div class="v-orders-card">
              <div class="v-orders-head"><small>LIVE ORDERS</small><span><Bell class="h-3 w-3" /> New order</span></div>
              <div class="v-order-row"><span class="v-order-icon is-food"><Utensils /></span><div><b>Jollof rice and chicken</b><small>Order for hostel delivery</small></div><em class="is-accept">Accept</em></div>
              <div class="v-order-row"><span class="v-order-icon is-service"><Scissors /></span><div><b>Hair braiding</b><small>Booking, tomorrow 2:00 pm</small></div><em class="is-booked">Booked</em></div>
              <div class="v-order-row"><span class="v-order-icon is-wallet"><Banknote /></span><div><b>Instant escrow settlement</b><small>Straight to your bank</small></div><em class="is-paid">Paid</em></div>
            </div>
            <div class="v-count-badge"><strong>30,000+</strong><span>students<br />on campus</span></div>
          </div>
        </div>

        <div class="v-marquee is-dark"><div><span>Delivered Across Campus</span><b>✦</b><span>Fast &amp; Reliable Payouts</span><b>✦</b><span>Orders Come to You</span><b>✦</b><span>Zero Commission on Your First 50 Orders</span></div></div>
        <div class="v-marquee is-orange"><div><span>Zero Commission on Your First 50 Orders</span><b>✦</b><span>Delivered Across Campus</span><b>✦</b><span>Fast &amp; Reliable Payouts</span><b>✦</b><span>Orders Come to You</span></div></div>
      </section>

      <section id="features" class="v-toolkit">
        <div class="v-pill"><Zap class="h-4 w-4" /> The Vendor Toolkit</div>
        <h2>Everything you need to<br /><em>dominate campus commerce.</em></h2>
        <p class="v-toolkit-lead">We built Erranders strictly for the chaos of a busy campus. Accept orders, manage bookings, analyze sales, and update your offerings in seconds.</p>
        <div class="v-tool-grid">
          <article>
            <span class="v-tool-icon is-amber"><ClipboardList /></span>
            <h3>Product &amp; Service<br />Management</h3>
            <p>Upload delicious dishes or list your services, manage variations, set prices, and configure your availability calendar instantly.</p>
            <div class="v-menu-mock">
              <div><b>Jollof rice</b><span>₦2,500</span><i class="is-on"><span /></i></div>
              <div><b>Hair braiding</b><span>₦15,000</span><i class="is-on"><span /></i></div>
              <div><b>Zobo</b><span>₦800</span><i><span /></i></div>
            </div>
          </article>
          <article>
            <span class="v-tool-icon is-purple"><Bell /></span>
            <h3>Live Orders &amp;<br />Appointments</h3>
            <p>Accept, prepare, and dispatch orders or manage bookings in real-time. Hear loud ringtones for new requests so you never miss a sale.</p>
            <div class="v-ring-mock"><div><Bell /> <b>New order ringing</b></div><span><em>Accept</em><i>Later</i></span></div>
          </article>
          <article>
            <span class="v-tool-icon is-blue"><BarChart3 /></span>
            <h3>Analytics Dashboard</h3>
            <p>Track daily revenue, identify your top-selling items or services, and view success rates to scale your business smartly.</p>
            <div class="v-chart"><i style="height:33%" /><i style="height:45%" /><i style="height:39%" /><i style="height:55%" /><i style="height:78%" class="is-hot" /><i style="height:50%" /><i style="height:43%" /></div>
          </article>
          <article>
            <span class="v-tool-icon is-yellow"><Store /></span>
            <h3>Instant Setup</h3>
            <p>Create your vendor profile, add your payout bank account, and start receiving orders and appointments from students in under 5 minutes.</p>
            <div class="v-setup-mock"><span><CheckCircle2 /> Vendor profile</span><span><CheckCircle2 /> Payout bank account</span><span><CheckCircle2 /> First order in</span></div>
          </article>
        </div>
      </section>

      <section class="v-models">
        <div class="v-pill is-warm">✦ Built for every campus hustle</div>
        <h2>Not just food. <em>Built for all<br />campus businesses.</em></h2>
        <p class="v-models-lead">Whether you cook from your hostel, style hair, clean rooms, or sell sneakers, Erranders gives you a branded digital storefront with automated dispatch and payments.</p>
        <div class="v-model-grid">
          <article v-for="model in businessModels" :key="model.title" class="v-model-card" :class="model.tone">
            <div class="v-model-top"><span class="v-model-icon"><component :is="model.icon" /></span><b>{{ model.badge }}</b></div>
            <div class="v-model-body">
              <h3>{{ model.title }}</h3>
              <p>{{ model.description }}</p>
              <ul><li v-for="feature in model.features" :key="feature"><CheckCircle2 /> {{ feature }}</li></ul>
              <NuxtLink to="/auth/register" class="v-model-btn">{{ model.cta }} <ArrowRight /></NuxtLink>
            </div>
          </article>
        </div>
      </section>

      <section id="calculator" class="v-calculator-wrap">
        <div class="v-calculator">
          <div class="v-calc-copy">
            <div class="v-calc-label"><Calculator /> Campus Profit Calculator</div>
            <h2>Estimate your monthly<br />campus <em>revenue.</em></h2>
            <p>Adjust your expected daily orders and average price to see your earning potential on Erranders.</p>
            <div class="v-slider-box">
              <div class="v-slider-head"><span>Daily orders or appointments</span><b>{{ calcDailyOrders }} / day</b></div>
              <input v-model.number="calcDailyOrders" type="range" min="3" max="60" step="1" />
              <div class="v-slider-scale"><span>3 orders</span><span>20 orders (average)</span><span>60+ orders (peak)</span></div>
            </div>
            <div class="v-slider-box">
              <div class="v-slider-head"><span>Average price per order or service</span><b>₦{{ calcAvgValue.toLocaleString() }}</b></div>
              <input v-model.number="calcAvgValue" type="range" min="800" max="15000" step="100" />
              <div class="v-slider-scale"><span>₦800 quick bite</span><span>₦2,500 standard meal</span><span>₦15,000 services</span></div>
            </div>
          </div>
          <div class="v-projection">
            <small>PROJECTED MONTHLY GROSS</small>
            <strong>₦{{ calcMonthlyRevenue.toLocaleString() }}</strong>
            <p>Estimated ~{{ calcMonthlyTransactions }} monthly transactions</p>
            <div><span><CheckCircle2 /> Estimated net earnings</span><b>~₦{{ calcEstimatedProfit.toLocaleString() }}</b></div>
            <div><span><CheckCircle2 /> Delivery hassles</span><b>0% (Handled by Ninjas)</b></div>
            <div><span><CheckCircle2 /> Bank payouts</span><b>Instant escrow settlement</b></div>
            <NuxtLink to="/auth/register">Start Selling on Campus <ArrowRight /></NuxtLink>
          </div>
        </div>
      </section>

      <section id="stories" class="v-stories">
        <h2>Trusted by <em>top campus brands.</em></h2>
        <p>Hear from vendors who scaled their kitchens with Erranders.</p>
        <div class="v-story-grid">
          <article v-for="story in successStories" :key="story.name">
            <div class="v-story-strip" aria-hidden="true" />
            <Quote class="v-quote" />
            <p>“{{ story.quote }}”</p>
            <div class="v-person"><span>{{ story.initial }}</span><div><b>{{ story.name }}</b><small><Store /> {{ story.brand }}</small></div></div>
          </article>
        </div>
      </section>

      <section id="contact" class="v-cta-wrap">
        <div class="v-cta">
          <span class="v-watermark">Start Selling</span>
          <h2>Ready to digitize your<br /><em>campus restaurant?</em></h2>
          <p>Join hundreds of successful vendors on Erranders today and watch your order volume explode.</p>
          <div><NuxtLink to="/auth/register" class="v-btn is-orange">Create Free Profile <ArrowRight class="h-4 w-4" /></NuxtLink><NuxtLink to="/auth/register" class="v-btn is-ghost">Open Storefront <ArrowUpRight class="h-4 w-4" /></NuxtLink></div>
        </div>
      </section>
    </main>

    <footer id="faq" class="v-footer">
      <div class="v-footer-main">
        <div><div class="v-footer-brand"><span>🛍</span><b>Erranders Vendors</b></div><p>Providing vendors with powerful digital infrastructure to dominate campus food delivery and logistics.</p><div class="v-socials"><a href="#" aria-label="X">𝕏</a><a href="https://instagram.com/erranders.official1" target="_blank" rel="noopener" aria-label="Instagram">◎</a><a href="#" aria-label="TikTok">♪</a></div></div>
        <div><small>PLATFORM</small><a href="#features">About Us</a><a href="#contact">Contact Sales</a><a href="#faq">Knowledge Base</a></div>
        <div><small>LEGAL</small><a href="/terms">Vendor Agreement</a><a href="/privacy">Privacy Policy</a></div>
        <div><small>ECOSYSTEM</small><a href="https://www.erranders.org/vendors">🍴 Order Food</a><a href="https://dispatch.erranders.org">🚲 Become a Rider</a></div>
      </div>
      <div class="v-footer-bottom"><b>Erranders is a product of Erranders Company Limited.</b><span>© 2026 Erranders Company Limited. All rights reserved.</span></div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUser } from '@/composables/modules/auth/user'
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Store, TrendingUp, Zap, Activity,
  ClipboardList, BarChart3, Menu, Bell, Banknote, Utensils, Scissors,
  ShoppingCart, ShoppingBag, Calculator, Quote, X, ChevronRight, Wallet,
  MessageSquare, Settings, LogOut
} from 'lucide-vue-next'

definePageMeta({ layout: false })

useHead({
  title: 'Erranders for Vendors | Grow Your Campus Business',
  meta: [{ name: 'description', content: 'Sell to 30,000+ students on campus. Launch a free campus store, manage orders and appointments, and get instant escrow payouts with Erranders.' }],
})

const { isLoggedIn, user, logOut } = useUser()
const mobileNav = ref(false)
const vendorName = computed(() => `${user.value?.firstName || ''} ${user.value?.lastName || ''}`.trim() || user.value?.email || 'Campus Vendor')
const vendorInitial = computed(() => (user.value?.firstName?.[0] || user.value?.email?.[0] || 'V').toUpperCase())
const logoutVendor = () => { mobileNav.value = false; logOut(); navigateTo('/') }
const calcDailyOrders = ref(18)
const calcAvgValue = ref(2500)
const calcMonthlyRevenue = computed(() => calcDailyOrders.value * calcAvgValue.value * 30)
const calcEstimatedProfit = computed(() => Math.round(calcMonthlyRevenue.value * 0.92))
const calcMonthlyTransactions = computed(() => calcDailyOrders.value * 30)

const businessModels = [
  { icon: Utensils, title: 'Food, Kitchens & Buka', badge: 'FOOD & SNACKS', tone: 'is-food', cta: 'Start Free Food Store', description: 'Perfect for hostel cooks, pack sellers, canteens, bakeries, and drink vendors.', features: ['Takeaway pack add-ons', 'Prep-time paced ordering', 'Meal Desk recurring batch orders', 'Direct hostel room dispatch'] },
  { icon: Scissors, title: 'Campus Services & Skills', badge: 'SERVICES & APPOINTMENTS', tone: 'is-service', cta: 'Start Free Campus Store', description: 'For student nail techs, barbers, hair braiders, fumigation, laundry & gadget repair.', features: ['Interactive booking calendar', 'Custom service price menus', 'Direct WhatsApp & student chat', 'Zero delivery friction'] },
  { icon: ShoppingCart, title: 'Mini-Marts & Groceries', badge: 'PROVISIONS & MARTS', tone: 'is-mart', cta: 'Start Free Mini-Marts Store', description: 'For grocery shops, provision marts, toiletries, and hostel everyday essentials.', features: ['Fast bulk inventory upload', 'Instant out-of-stock toggling', 'Late-night hostel drops', 'Bulk cart bundling'] },
  { icon: ShoppingBag, title: 'Fashion, Merch & Retail', badge: 'BOUTIQUES & TECH', tone: 'is-retail', cta: 'Start Free Fashion Store', description: 'For student boutiques, thrift wear, shoes, cosmetics, and electronics repair.', features: ['Size & color variants', 'High-res gallery displays', 'Direct student pickup or delivery', 'Instant escrow payout'] },
]

const successStories = [
  { initial: 'A', name: 'Adeola', brand: 'Glow Beauty Studio', quote: 'The calendar system is a lifesaver. Students now book their hair appointments ahead of time, and my salon is never overcrowded.' },
  { initial: 'M', name: 'Mama Nkechi', brand: 'Nkechi Foods & Spa', quote: 'Managing services and physical products in one place is so easy. If we are fully booked, I just toggle it off on my phone in 2 seconds.' },
  { initial: 'C', name: 'Chef Tunde', brand: 'Campus Grill House', quote: 'Joining Erranders doubled our daily orders. Reaching students directly in their hostels was a game changer for our weekend sales.' },
  { initial: 'S', name: 'Sarah', brand: 'Fresh Bites Bakery', quote: 'The instant payout feature is incredible. Cash flow is crucial for our inventory, and Erranders makes it seamless.' },
]
</script>

<style scoped>
.vendor-page { min-height: 100vh; background: #fdfcf9; color: #15100c; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; overflow: hidden; }
.v-nav-wrap { position: relative; z-index: 40; padding: 24px 24px 0; }
.v-nav { display: flex; align-items: center; gap: 38px; max-width: 1360px; margin: 0 auto; border-radius: 999px; background: #15100c; padding: 11px 14px 11px 28px; box-shadow: 0 10px 25px rgba(21,16,12,.12); }
.v-brand img { display: block; width: 135px; height: auto; }
.v-nav-links { display: flex; align-items: center; gap: 36px; margin-left: auto; }
.v-nav-links a { color: #f5f1ea; font-size: 11px; font-weight: 700; text-decoration: none; }
.v-nav-links a:hover { color: #f26a2e; }
.v-nav-actions { display: flex; align-items: center; gap: 17px; margin-left: auto; }
.v-login { color: #f5f1ea; font-size: 11px; font-weight: 700; text-decoration: none; }
.v-nav-cta { display: inline-flex; align-items: center; gap: 8px; border-radius: 999px; background: #f26a2e; padding: 11px 19px; color: #15100c; font-size: 11px; font-weight: 900; text-decoration: none; }
.v-burger { display: none; place-items: center; width: 38px; height: 38px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; background: transparent; color: #fff; }
.v-mobile-nav { display: none; }

.v-hero { position: relative; padding: 52px 24px 0; background-image: radial-gradient(#dcd5ca 1px, transparent 1px); background-size: 21px 21px; }
.v-hero-inner { display: grid; grid-template-columns: 1.03fr .97fr; align-items: center; gap: 30px; max-width: 1360px; margin: 0 auto; min-height: 670px; }
.v-hero-copy { max-width: 680px; }
.v-active { display: inline-flex; align-items: center; gap: 7px; margin-bottom: 24px; border: 1px solid #f5c8a9; border-radius: 999px; background: #fff5ec; padding: 8px 13px; color: #b85721; font-size: 8px; font-weight: 800; letter-spacing: .07em; text-transform: uppercase; }
.v-active span { width: 6px; height: 6px; border-radius: 999px; background: #f26a2e; }
.v-hero h1 { margin: 0; font-size: clamp(68px, 7.7vw, 108px); font-weight: 900; line-height: .87; letter-spacing: -.075em; }
.v-hero h1 em { display: block; color: #f26a2e; font-family: Georgia, "Times New Roman", serif; font-weight: 500; font-style: italic; letter-spacing: -.065em; }
.v-hero h2 { max-width: 600px; margin: 22px 0 0; color: #a94318; font-size: 23px; font-weight: 900; letter-spacing: -.03em; }
.v-hero-copy > p { max-width: 590px; margin: 13px 0 0; color: #514b45; font-size: 14px; line-height: 1.62; }
.v-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.v-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border-radius: 999px; padding: 14px 21px; font-size: 11px; font-weight: 900; text-decoration: none; }
.v-btn.is-orange { background: #f26a2e; color: #fff; }
.v-btn.is-dark { background: #15100c; color: #fff; }
.v-btn.is-ghost { border: 1px solid #fff; background: transparent; color: #fff; }
.v-checks { display: flex; flex-wrap: wrap; gap: 8px 25px; margin: 25px 0 0; padding: 0; list-style: none; color: #5b564f; font-size: 10px; font-weight: 600; }
.v-checks li { display: inline-flex; align-items: center; gap: 5px; }
.v-checks svg { width: 14px; color: #3b9660; }
.v-hero-art { position: relative; min-height: 500px; }
.v-awning { position: absolute; top: 10%; left: 10%; right: 5%; height: 55px; border-radius: 18px 18px 0 0; background: repeating-linear-gradient(90deg, #f26a2e 0 52px, #fff0e4 52px 96px); }
.v-orders-card { position: absolute; top: 18%; left: 14%; right: 7%; border-radius: 9px; background: #fffdf9; padding: 22px; box-shadow: 0 20px 38px rgba(68,43,24,.13); }
.v-orders-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: 12px; border-bottom: 1px solid #eee5da; }
.v-orders-head small { color: #8d8175; font-size: 9px; font-weight: 900; letter-spacing: .12em; }
.v-orders-head span { display: inline-flex; align-items: center; gap: 4px; border-radius: 999px; background: #15100c; padding: 6px 9px; color: #fff; font-size: 8px; font-weight: 800; }
.v-order-row { display: grid; grid-template-columns: 42px 1fr auto; align-items: center; gap: 11px; padding: 16px 0; border-bottom: 1px solid #eee5da; }
.v-order-row:last-child { border: 0; }
.v-order-icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 9px; }
.v-order-icon svg { width: 18px; }
.v-order-icon.is-food { background: #fff3e4; color: #d85a19; }
.v-order-icon.is-service { background: #f3e9ff; color: #8c52c4; }
.v-order-icon.is-wallet { background: #e9faec; color: #2f8a4c; }
.v-order-row b { display: block; font-size: 13px; font-weight: 800; }
.v-order-row small { display: block; margin-top: 2px; color: #7f7469; font-size: 10px; }
.v-order-row em { border-radius: 999px; padding: 7px 11px; font-size: 8px; font-style: normal; font-weight: 800; }
.v-order-row em.is-accept { background: #f26a2e; color: #fff; }
.v-order-row em.is-booked { background: #f0e5fb; color: #834bb8; }
.v-order-row em.is-paid { background: #e9faec; color: #2e8b4b; }
.v-count-badge { position: absolute; left: 0; bottom: 23%; display: grid; place-items: center; width: 112px; height: 112px; border-radius: 999px; background: #15100c; color: #fff; text-align: center; transform: rotate(-9deg); box-shadow: 0 12px 24px rgba(0,0,0,.16); }
.v-count-badge strong { font-size: 25px; line-height: .8; letter-spacing: -.06em; }
.v-count-badge span { margin-top: -21px; font-size: 8px; line-height: 1.15; }
.v-marquee { position: relative; z-index: 2; width: calc(100% + 60px); margin-left: -30px; overflow: hidden; white-space: nowrap; }
.v-marquee.is-dark { transform: rotate(-1.3deg); background: #15100c; color: #fff; padding: 10px 0; }
.v-marquee.is-orange { transform: rotate(-1.3deg); margin-top: -3px; background: #f26a2e; color: #15100c; padding: 10px 0; }
.v-marquee div { display: flex; align-items: center; justify-content: center; gap: 30px; width: max-content; margin: 0 auto; padding: 0 30px; }
.v-marquee span { font-size: 19px; font-weight: 900; letter-spacing: -.04em; }
.v-marquee b { color: #f26a2e; font-size: 18px; }
.v-marquee.is-orange b { color: #fff; }

.v-toolkit, .v-models, .v-stories { padding: 68px 24px; background: #fdfcf9; background-image: radial-gradient(#ddd7cd 1px, transparent 1px); background-size: 21px 21px; }
.v-pill { display: flex; align-items: center; justify-content: center; gap: 5px; width: fit-content; margin: 0 auto 13px; border-radius: 999px; background: #e9faec; padding: 8px 13px; color: #237a43; font-size: 9px; font-weight: 800; }
.v-pill.is-warm { background: #fff0e5; color: #ad5425; }
.v-toolkit h2, .v-models h2 { margin: 0; text-align: center; font-size: clamp(43px, 5.3vw, 73px); line-height: .93; font-weight: 900; letter-spacing: -.07em; }
.v-toolkit h2 em, .v-models h2 em { color: #f26a2e; font-family: Georgia, serif; font-weight: 500; font-style: italic; letter-spacing: -.06em; }
.v-toolkit-lead, .v-models-lead { max-width: 690px; margin: 17px auto 31px; color: #615a53; text-align: center; font-size: 13px; line-height: 1.55; }
.v-tool-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; max-width: 1360px; margin: 0 auto; }
.v-tool-grid article { display: flex; flex-direction: column; min-height: 493px; border: 1px solid #e4dbd0; border-radius: 18px; background: #fffdf9; padding: 27px; }
.v-tool-icon { display: grid; place-items: center; width: 49px; height: 49px; margin-bottom: 22px; border-radius: 12px; }
.v-tool-icon svg { width: 22px; }
.v-tool-icon.is-amber { background: #fff1df; color: #c26b1a; }
.v-tool-icon.is-purple { background: #f3e9ff; color: #8c52c4; }
.v-tool-icon.is-blue { background: #e8f1ff; color: #4078b4; }
.v-tool-icon.is-yellow { background: #fff5d8; color: #b58b20; }
.v-tool-grid h3 { margin: 0; font-size: 29px; line-height: 1.04; font-weight: 900; letter-spacing: -.04em; }
.v-tool-grid article > p { margin: 14px 0 20px; color: #5e574f; font-size: 13px; line-height: 1.55; }
.v-menu-mock { display: grid; gap: 11px; margin-top: auto; border-radius: 9px; background: #fbf6ef; padding: 14px; }
.v-menu-mock div { display: flex; align-items: center; gap: 8px; font-size: 11px; }
.v-menu-mock b { flex: 1; }
.v-menu-mock span { color: #817569; }
.v-menu-mock i { display: flex; align-items: center; justify-content: flex-end; width: 30px; height: 16px; border-radius: 999px; background: #ddd3c7; padding: 2px; }
.v-menu-mock i span { display: block; width: 12px; height: 12px; border-radius: 999px; background: #fff; }
.v-menu-mock i.is-on { background: #35bb69; }
.v-menu-mock i.is-on span { margin-left: auto; }
.v-ring-mock { margin-top: auto; border-radius: 9px; background: #15100c; padding: 17px; color: #fff; }
.v-ring-mock div { display: flex; align-items: center; gap: 6px; font-size: 11px; }
.v-ring-mock div svg { width: 13px; color: #f26a2e; }
.v-ring-mock span { display: flex; gap: 5px; margin-top: 15px; }
.v-ring-mock em, .v-ring-mock i { border-radius: 999px; padding: 9px 16px; font-size: 10px; font-style: normal; font-weight: 800; }
.v-ring-mock em { background: #f26a2e; color: #fff; }
.v-ring-mock i { border: 1px solid rgba(255,255,255,.3); }
.v-chart { display: flex; align-items: flex-end; gap: 9px; height: 145px; margin-top: auto; border-radius: 7px; background: #fbf6ef; padding: 14px; }
.v-chart i { flex: 1; border-radius: 3px 3px 0 0; background: #efc4a9; }
.v-chart i.is-hot { background: #f26a2e; }
.v-setup-mock { display: grid; gap: 10px; margin-top: auto; border-radius: 7px; background: #fbf6ef; padding: 10px; }
.v-setup-mock span { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; }
.v-setup-mock svg { width: 12px; color: #299354; }

.v-models { padding-top: 60px; }
.v-model-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 13px; max-width: 1360px; margin: 0 auto; }
.v-model-card { overflow: hidden; border: 1px solid #e4dbd0; border-radius: 16px; background: #fffdf9; }
.v-model-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 106px; padding: 22px 24px; }
.v-model-card.is-food .v-model-top { background: #fff1df; }
.v-model-card.is-service .v-model-top { background: #f3e9ff; }
.v-model-card.is-mart .v-model-top { background: #e9faec; }
.v-model-card.is-retail .v-model-top { background: #e8f1ff; }
.v-model-icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 8px; background: #fff; }
.v-model-icon svg { width: 23px; }
.v-model-top b { border: 1px solid currentColor; border-radius: 999px; padding: 7px 13px; font-size: 7px; letter-spacing: .06em; }
.is-food .v-model-top b { color: #b45a18; }
.is-service .v-model-top b { color: #8651b8; }
.is-mart .v-model-top b { color: #28834a; }
.is-retail .v-model-top b { color: #3e6fa5; }
.v-model-body { padding: 24px 24px 22px; }
.v-model-body h3 { margin: 0; font-size: 30px; line-height: 1.06; font-weight: 900; letter-spacing: -.04em; }
.v-model-body > p { min-height: 88px; margin: 15px 0 18px; color: #5e574f; font-size: 13px; line-height: 1.5; }
.v-model-body ul { display: grid; gap: 12px; margin: 0; padding: 18px 0 0; border-top: 1px dashed #ddd3c7; list-style: none; }
.v-model-body li { display: flex; align-items: flex-start; gap: 6px; color: #4e4842; font-size: 12px; line-height: 1.35; }
.v-model-body li svg { flex: none; width: 14px; color: #2e9a57; }
.v-model-btn { display: flex; align-items: center; justify-content: space-between; gap: 5px; margin-top: 27px; border-radius: 9px; background: #15100c; padding: 14px 16px; color: #fff; font-size: 11px; font-weight: 800; text-decoration: none; }
.v-model-btn svg { width: 12px; }

.v-calculator-wrap { padding: 20px 20px 55px; background: #fdfcf9; }
.v-calculator { display: grid; grid-template-columns: 1.04fr .96fr; gap: 48px; max-width: 1360px; margin: 0 auto; border-radius: 26px; background: #15100c; padding: 52px 55px; color: #fff; box-shadow: 0 18px 50px rgba(0,0,0,.17); }
.v-calc-label { display: inline-flex; align-items: center; gap: 6px; border: 1px solid rgba(242,106,46,.5); border-radius: 7px; padding: 6px 9px; color: #e18454; font-size: 7px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; }
.v-calc-label svg { width: 12px; }
.v-calc-copy h2 { margin: 20px 0 12px; font-size: clamp(43px, 4.8vw, 68px); line-height: .94; font-weight: 900; letter-spacing: -.065em; }
.v-calc-copy h2 em { color: #f26a2e; font-family: Georgia, serif; font-weight: 500; font-style: italic; }
.v-calc-copy > p { margin: 0 0 21px; color: #b8aba0; font-size: 11px; line-height: 1.5; }
.v-slider-box { border: 1px solid rgba(255,255,255,.13); border-radius: 12px; background: #1d1814; padding: 20px 21px; margin-top: 13px; }
.v-slider-head { display: flex; justify-content: space-between; gap: 10px; color: #c8bcb0; font-size: 7px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.v-slider-head b { border-radius: 4px; background: #402215; padding: 4px 7px; color: #f26a2e; font-size: 10px; letter-spacing: 0; }
.v-slider-box input { width: 100%; margin: 15px 0 2px; accent-color: #f26a2e; }
.v-slider-scale { display: flex; justify-content: space-between; color: #998d82; font-size: 7px; }
.v-slider-scale span:nth-child(2) { color: #d8ccc0; }
.v-projection { align-self: center; border-radius: 14px; background: #fffdf9; padding: 32px 34px; color: #15100c; }
.v-projection > small { color: #887c70; font-size: 7px; font-weight: 900; letter-spacing: .12em; }
.v-projection > strong { display: block; margin-top: 5px; font-size: clamp(45px, 5vw, 68px); line-height: 1; letter-spacing: -.07em; }
.v-projection > p { margin: 5px 0 17px; color: #8c7f73; font-size: 8px; }
.v-projection > div { display: flex; justify-content: space-between; gap: 9px; padding: 9px 0; border-top: 1px dashed #e3d9cd; color: #6c6157; font-size: 8px; }
.v-projection > div span { display: flex; align-items: center; gap: 4px; }
.v-projection > div svg { width: 12px; color: #2e9a57; }
.v-projection > div b { color: #27844b; font-size: 8px; text-align: right; }
.v-projection > div:nth-of-type(2) b, .v-projection > div:nth-of-type(3) b { color: #15100c; }
.v-projection > a { display: flex; align-items: center; justify-content: space-between; margin-top: 17px; border-radius: 7px; background: #f26a2e; padding: 13px 14px; color: #fff; font-size: 10px; font-weight: 900; text-decoration: none; }
.v-projection > a svg { width: 15px; }

.v-stories { padding-top: 45px; }
.v-stories h2 { margin: 0; text-align: center; font-size: clamp(41px, 5vw, 69px); line-height: .95; font-weight: 900; letter-spacing: -.07em; }
.v-stories h2 em { color: #f26a2e; font-family: Georgia, serif; font-weight: 500; font-style: italic; letter-spacing: -.06em; }
.v-stories > p { margin: 10px 0 26px; text-align: center; color: #6d645c; font-size: 11px; }
.v-story-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; max-width: 1360px; margin: 0 auto; }
.v-story-grid article { position: relative; min-height: 325px; border: 1px solid #e4dbd0; border-radius: 15px; background: #fffdf9; padding: 30px 26px 24px; overflow: hidden; }
.v-story-strip { position: absolute; top: 0; left: 0; right: 0; height: 14px; background: repeating-linear-gradient(90deg, #f26a2e 0 16px, #fff0e4 16px 32px); opacity: .95; }
.v-quote { width: 24px; color: #f26a2e; opacity: .45; margin-top: 7px; }
.v-story-grid article > p { min-height: 140px; margin: 14px 0 22px; color: #302a25; font-size: 15px; font-weight: 600; line-height: 1.45; }
.v-person { display: flex; align-items: center; gap: 7px; }
.v-person > span { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 999px; background: #f2ebe3; color: #5c5148; font-size: 9px; font-weight: 900; }
.v-person b { display: block; color: #27211c; font-size: 12px; }
.v-person small { display: flex; align-items: center; gap: 3px; margin-top: 2px; color: #b35a2b; font-size: 9px; font-weight: 700; }
.v-person small svg { width: 9px; }

.v-cta-wrap { padding: 0 20px 28px; background: #fdfcf9; }
.v-cta { position: relative; overflow: hidden; max-width: 1360px; margin: 0 auto; border-radius: 23px; background: #15100c; padding: 58px 24px; text-align: center; color: #fff; }
.v-watermark { position: absolute; inset: 0; display: grid; place-items: center; color: rgba(255,255,255,.035); font-size: 170px; font-weight: 900; letter-spacing: -.08em; white-space: nowrap; user-select: none; }
.v-cta h2, .v-cta p, .v-cta > div { position: relative; z-index: 1; }
.v-cta h2 { margin: 0; font-size: clamp(38px, 5vw, 66px); line-height: .92; font-weight: 900; letter-spacing: -.07em; }
.v-cta h2 em { color: #f26a2e; font-family: Georgia, serif; font-weight: 500; font-style: italic; }
.v-cta p { margin: 13px 0 21px; color: #c9bdb2; font-size: 11px; }
.v-cta > div { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; }

.v-footer { background: #15100c; padding: 35px 24px 22px; color: #fff; }
.v-footer-main { display: grid; grid-template-columns: 1.7fr 1fr 1fr 1.15fr; gap: 36px; max-width: 1360px; margin: 0 auto; padding-bottom: 26px; border-bottom: 1px solid rgba(255,255,255,.13); }
.v-footer-brand { display: flex; align-items: center; gap: 9px; }
.v-footer-brand span { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 8px; background: #f26a2e; color: #15100c; }
.v-footer-brand b { color: #f26a2e; font-size: 16px; font-weight: 900; }
.v-footer-main > div > p { max-width: 300px; margin: 12px 0 16px; color: #b1a499; font-size: 10px; line-height: 1.55; }
.v-socials { display: flex; gap: 7px; }
.v-socials a { display: grid; place-items: center; width: 29px; height: 29px; border: 1px solid rgba(255,255,255,.18); border-radius: 7px; color: #d6cbc0; text-decoration: none; }
.v-footer-main small { display: block; margin-bottom: 12px; color: #e2763e; font-size: 7px; font-weight: 900; letter-spacing: .15em; }
.v-footer-main a { display: block; margin: 10px 0; color: #e3d9ce; font-size: 10px; font-weight: 700; text-decoration: none; }
.v-footer-main a:hover { color: #f26a2e; }
.v-footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; max-width: 1360px; margin: 15px auto 0; color: #8d8176; font-size: 8px; }
.v-footer-bottom b { color: #c8beb4; }

@media (max-width: 1000px) {
  .v-nav-wrap { padding: 13px 12px 0; }
  .v-nav { padding: 8px 9px 8px 16px; gap: 10px; }
  .v-brand img { width: 105px; }
  .v-nav-links { display: none; }
  .v-nav-actions { margin-left: auto; }
  .v-burger { display: grid; }
  .v-login { display: none; }
  .v-nav-cta { padding: 9px 13px; font-size: 10px; }
  .v-mobile-nav { position: absolute; top: 61px; left: 12px; right: 12px; display: grid; border-radius: 14px; background: #fffdf9; padding: 8px; box-shadow: 0 12px 30px rgba(0,0,0,.14); }
  .v-mobile-nav a { padding: 10px; color: #15100c; font-size: 12px; font-weight: 800; text-decoration: none; }
  .v-hero { padding: 45px 16px 0; }
  .v-hero-inner { display: flex; flex-direction: column; align-items: stretch; min-height: 0; }
  .v-hero-copy { max-width: 100%; }
  .v-hero h1 { font-size: clamp(58px, 15vw, 84px); }
  .v-hero h2 { font-size: 22px; }
  .v-actions { flex-direction: column; }
  .v-btn { width: 100%; }
  .v-checks { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .v-hero-art { min-height: 370px; margin-top: 22px; }
  .v-awning { top: 7%; left: 3%; right: 2%; height: 45px; }
  .v-orders-card { top: 18%; left: 5%; right: 2%; padding: 13px; }
  .v-count-badge { left: 0; bottom: 17%; width: 92px; height: 92px; }
  .v-count-badge strong { font-size: 20px; }
  .v-count-badge span { margin-top: -16px; font-size: 7px; }
  .v-marquee { width: calc(100% + 30px); margin-left: -15px; }
  .v-marquee div { justify-content: flex-start; gap: 24px; }
  .v-marquee span { font-size: 16px; }
  .v-toolkit, .v-models, .v-stories { padding-left: 16px; padding-right: 16px; }
  .v-toolkit h2, .v-models h2 { font-size: 47px; }
  .v-tool-grid { grid-template-columns: 1fr; }
  .v-model-grid { grid-template-columns: 1fr; }
  .v-model-card { min-height: auto; }
  .v-model-body > p { min-height: 0; }
  .v-calculator-wrap { padding: 12px 12px 40px; }
  .v-calculator { grid-template-columns: 1fr; gap: 22px; padding: 25px 20px; }
  .v-calc-copy h2 { font-size: 40px; }
  .v-projection { padding: 21px; }
  .v-story-grid { grid-template-columns: 1fr 1fr; }
  .v-story-grid article > p { min-height: 0; }
  .v-cta-wrap { padding: 0 12px 22px; }
  .v-cta { padding: 43px 18px; }
  .v-watermark { font-size: 120px; }
  .v-footer { padding: 27px 16px 18px; }
  .v-footer-main { grid-template-columns: 1fr 1fr; gap: 24px; }
  .v-footer-main > div:first-child { grid-column: 1 / -1; }
}
@media (max-width: 450px) {
  .v-toolkit h2, .v-models h2 { font-size: 42px; }
  .v-hero h2 { font-size: 21px; }
  .v-story-grid { grid-template-columns: 1fr; }
  .v-footer-bottom { flex-direction: column; }
}


/* ===== Full-screen vendor landing menu ===== */
.vm-shell { position: fixed; inset: 0; z-index: 100; display: flex; flex-direction: column; overflow-y: auto; background: #0e0b09; padding: 18px 18px calc(16px + env(safe-area-inset-bottom)); color: #fff; }
.vm-glow { position: fixed; top: -120px; right: -100px; width: 330px; height: 330px; border-radius: 999px; background: #f26a2e; opacity: .28; filter: blur(85px); pointer-events: none; }
.vm-top { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; }
.vm-logo img { display: block; width: 108px; height: auto; }
.vm-close { display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; background: rgba(255,255,255,.06); color: #fff; }
.vm-user { position: relative; z-index: 1; display: flex; align-items: center; gap: 11px; margin-top: 25px; }
.vm-avatar { display: grid; place-items: center; flex: none; width: 51px; height: 51px; border-radius: 15px; background: #f26a2e; color: #15100c; font-size: 19px; font-weight: 900; }
.vm-user small { color: #f26a2e; font-size: 6.5px; font-weight: 900; letter-spacing: .14em; }
.vm-user h2 { margin: 2px 0 0; font-size: 21px; line-height: 1.05; font-weight: 900; letter-spacing: -.045em; }
.vm-user p { margin: 2px 0 0; color: #96897c; font-size: 8px; }
.vm-guest { position: relative; z-index: 1; margin-top: 26px; }
.vm-kicker { color: #f26a2e; font-size: 7px; font-weight: 900; letter-spacing: .16em; }
.vm-guest h2 { margin: 7px 0 0; font-size: 35px; line-height: .94; font-weight: 900; letter-spacing: -.06em; }
.vm-guest h2 em { color: #f26a2e; font-family: Georgia, serif; font-weight: 500; font-style: italic; }
.vm-guest > p { margin: 11px 0 16px; color: #a39689; font-size: 11px; line-height: 1.5; }
.vm-guest > div { display: grid; grid-template-columns: 1.25fr .75fr; gap: 7px; }
.vm-primary, .vm-secondary { display: flex; align-items: center; justify-content: center; gap: 6px; border-radius: 9px; padding: 12px 10px; font-size: 10px; font-weight: 900; text-decoration: none; }
.vm-primary { background: #f26a2e; color: #15100c; }
.vm-secondary { border: 1px solid rgba(255,255,255,.2); color: #fff; }
.vm-dashboard { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; margin-top: 15px; border-radius: 9px; background: #f26a2e; padding: 13px 14px; color: #15100c; font-size: 11px; font-weight: 900; text-decoration: none; }
.vm-links { position: relative; z-index: 1; display: grid; gap: 1px; margin-top: 21px; }
.vm-links > p { margin: 0 0 5px; color: #82766a; font-size: 6.5px; font-weight: 900; letter-spacing: .15em; }
.vm-links a { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,.1); padding: 13px 2px; color: #fff; font-size: 13px; font-weight: 700; text-decoration: none; }
.vm-links a > span { display: flex; align-items: center; gap: 8px; }
.vm-links a svg:first-child { width: 15px; color: #f26a2e; }
.vm-links a > svg:last-child { width: 14px; color: #655b51; }
.vm-quick { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 14px; }
.vm-quick a { display: flex; align-items: center; gap: 6px; border: 1px solid rgba(255,255,255,.13); border-radius: 8px; padding: 10px; color: #d6c9bd; font-size: 9px; font-weight: 700; text-decoration: none; }
.vm-quick a svg { width: 14px; color: #f26a2e; }
.vm-footer { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; padding-top: 18px; color: #7d7064; font-size: 7px; }
.vm-footer p { display: flex; align-items: center; gap: 5px; margin: 0; }
.vm-footer p span { width: 5px; height: 5px; border-radius: 999px; background: #35d06a; box-shadow: 0 0 0 3px rgba(53,208,106,.12); }
.vm-footer button, .vm-footer a { display: inline-flex; align-items: center; gap: 4px; border: 0; border-radius: 7px; background: rgba(255,255,255,.06); padding: 8px 9px; color: #e5a28d; font: inherit; font-size: 8px; font-weight: 800; text-decoration: none; }
.vm-fade-enter-active, .vm-fade-leave-active { transition: opacity .22s ease; }
.vm-fade-enter-from, .vm-fade-leave-to { opacity: 0; }
.vm-fade-enter-active .vm-user, .vm-fade-enter-active .vm-guest, .vm-fade-enter-active .vm-dashboard { animation: vmIn .4s cubic-bezier(.16,1,.3,1) both; }
.vm-fade-enter-active .vm-links, .vm-fade-enter-active .vm-quick { animation: vmIn .4s .06s cubic-bezier(.16,1,.3,1) both; }
@keyframes vmIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
</style>
