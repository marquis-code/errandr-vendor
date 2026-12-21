<template>
  <FullScreenLoader />
  <div class="min-h-screen bg-[#f8f9fb] overflow-x-hidden w-full max-w-[100vw]">
    
    <!-- Desktop Left Sidebar -->
    <aside class="hidden lg:flex flex-col bg-white border-r border-gray-100 min-h-screen fixed left-0 top-0 z-50 transition-all duration-300" :class="isSidebarMinimized ? 'w-20' : 'w-60'">
      <!-- Logo -->
      <div class="px-4 py-4 flex items-center gap-3 border-b border-gray-100" :class="isSidebarMinimized ? 'justify-center' : ''">
        <div v-if="isSidebarMinimized" class="w-9 h-9 rounded-lg overflow-hidden shrink-0">
          <video v-if="profile?.logo && profile.logo.match(/\.(mp4|webm|ogg|mov)$/i)" :src="profile.logo" class="w-full h-full object-cover" autoplay loop muted playsinline></video>
          <img v-else-if="profile?.logo" :src="profile.logo" class="w-full h-full object-cover" />
          <div v-else class="w-full h-full bg-parentPrimary text-white flex items-center justify-center font-bold text-sm uppercase">{{ profile?.storeName ? profile.storeName.charAt(0) : 'E' }}</div>
        </div>
        <template v-else>
          <div class="w-8 h-8 rounded-lg overflow-hidden shrink-0">
            <video v-if="profile?.logo && profile.logo.match(/\.(mp4|webm|ogg|mov)$/i)" :src="profile.logo" class="w-full h-full object-cover" autoplay loop muted playsinline></video>
            <img v-else-if="profile?.logo" :src="profile.logo" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full bg-parentPrimary text-white flex items-center justify-center font-bold text-sm uppercase">{{ profile?.storeName ? profile.storeName.charAt(0) : 'E' }}</div>
          </div>
          <span class="text-sm font-bold text-gray-900 truncate">{{ profile?.storeName || 'Merchant' }}</span>
        </template>

        <!-- Toggle -->
        <button 
          @click="isSidebarMinimized = !isSidebarMinimized"
          class="absolute -right-3 top-6 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-parentPrimary hover:border-parentPrimary z-50 transition-colors"
        >
          <ChevronLeft v-if="!isSidebarMinimized" class="w-3.5 h-3.5" />
          <ChevronRight v-else class="w-3.5 h-3.5" />
        </button>
      </div>

      <!-- Campus Badge -->
      <div v-if="!isSidebarMinimized" class="px-4 py-2 border-b border-gray-100 flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50/70">
        <MapPin class="w-3.5 h-3.5 text-[#FF5C1A] shrink-0" />
        <span class="truncate font-semibold text-gray-700">{{ vendorCampusName }}</span>
      </div>

      <!-- Store Status -->
      <div class="px-4 py-3 border-b border-gray-100" :class="isSidebarMinimized ? 'flex justify-center' : ''">
        <button 
          @click="handleToggleOnline" :disabled="isToggling"
          class="flex items-center gap-2 text-sm font-medium transition-colors"
          :class="isSidebarMinimized ? '' : 'w-full px-3 py-2 rounded-lg justify-between'"
          :style="profile?.isOnline ? 'background: #ecfdf5' : 'background: #fef2f2'"
          :title="isSidebarMinimized ? (profile?.isOnline ? 'Store Open' : 'Store Closed') : ''"
        >
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full shrink-0" :class="profile?.isOnline ? 'bg-emerald-500' : 'bg-red-400'"></span>
            <span v-if="!isSidebarMinimized" :class="profile?.isOnline ? 'text-emerald-700' : 'text-red-600'">
              Store {{ profile?.isOnline ? 'Open' : 'Closed' }}
            </span>
          </div>
          <!-- Real Toggle Visual -->
          <div v-if="!isSidebarMinimized"
            class="relative inline-flex h-4 w-7 flex-shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out"
            :class="profile?.isOnline ? 'bg-emerald-500' : 'bg-red-300'"
          >
            <span class="pointer-events-none inline-block h-3 w-3 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
              :class="profile?.isOnline ? 'translate-x-3' : 'translate-x-0'" />
          </div>
        </button>
      </div>
      
      <!-- Navigation -->
      <nav class="flex-1 py-3 space-y-0.5 overflow-y-auto" :class="isSidebarMinimized ? 'px-2' : 'px-3'">
        <p v-if="!isSidebarMinimized" class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">Main</p>
        <NuxtLink
          v-for="item in navItems.main"
          :key="item.path"
          :to="item.path"
          class="flex items-center py-2.5 text-sm font-medium rounded-lg transition-all"
          :class="[
            isActive(item.path) ? 'bg-parentPrimary text-white' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
            isSidebarMinimized ? 'justify-center px-0' : 'px-3'
          ]"
          :title="isSidebarMinimized ? item.label : ''"
        >
          <component :is="item.icon" class="w-[18px] h-[18px] shrink-0" :class="isSidebarMinimized ? '' : 'mr-3'" />
          <span v-if="!isSidebarMinimized">{{ item.label }}</span>
        </NuxtLink>

        <template v-if="navItems.more.length">
          <p v-if="!isSidebarMinimized" class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-4 mb-2 px-3">More</p>
          <div v-else class="my-2 border-t border-gray-100"></div>
          <NuxtLink
            v-for="item in navItems.more"
            :key="item.path"
            :to="item.path"
            class="flex items-center py-2.5 text-sm font-medium rounded-lg transition-all"
            :class="[
              isActive(item.path) ? 'bg-parentPrimary text-white' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
              isSidebarMinimized ? 'justify-center px-0' : 'px-3'
            ]"
            :title="isSidebarMinimized ? item.label : ''"
          >
            <component :is="item.icon" class="w-[18px] h-[18px] shrink-0" :class="isSidebarMinimized ? '' : 'mr-3'" />
            <span v-if="!isSidebarMinimized">{{ item.label }}</span>
          </NuxtLink>
        </template>
      </nav>

      <!-- Logout -->
      <div class="border-t border-gray-100" :class="isSidebarMinimized ? 'p-2' : 'p-3'">
        <button
          @click="handleLogoutClick"
          class="flex items-center w-full py-2.5 text-sm font-medium text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
          :class="isSidebarMinimized ? 'justify-center px-0' : 'px-3'"
        >
          <LogOut class="w-[18px] h-[18px] shrink-0" :class="isSidebarMinimized ? '' : 'mr-3'" />
          <span v-if="!isSidebarMinimized">Log Out</span>
        </button>
      </div>
    </aside>



    <!-- Full-screen merchant menu -->
    <Transition name="v-mega">
      <div v-if="showMobileMenu" class="v-mega">
        <div class="v-mega-glow" aria-hidden="true" />
        <header class="v-mega-top">
          <span class="v-mega-brand">
            <span class="v-mega-logo">
              <video v-if="profile?.logo && profile.logo.match(/\.(mp4|webm|ogg|mov)$/i)" :src="profile.logo" autoplay loop muted playsinline />
              <img v-else-if="profile?.logo" :src="profile.logo" alt="" />
              <span v-else>{{ profile?.storeName?.charAt(0) || 'E' }}</span>
            </span>
            <b>MERCHANT CONSOLE</b>
          </span>
          <button type="button" class="v-mega-close" aria-label="Close menu" @click="showMobileMenu = false"><X class="h-5 w-5" /></button>
        </header>

        <div class="v-mega-identity">
          <span class="v-mega-avatar">{{ userInitials }}</span>
          <div><small>WELCOME BACK</small><h2>{{ profile?.storeName || userDisplayName }}</h2><p>{{ userDisplayName }} · {{ user?.email }}</p></div>
        </div>

        <div class="v-mega-meta">
          <span><MapPin class="h-3.5 w-3.5" /> {{ vendorCampusName }}</span>
          <button type="button" @click="handleToggleOnline" :disabled="isToggling"><i :class="{ on: profile?.isOnline }" /> {{ profile?.isOnline ? 'Store open' : 'Store closed' }}</button>
        </div>

        <div class="v-mega-scroll">
          <p class="v-mega-label">MANAGE</p>
          <div class="v-mega-grid">
            <NuxtLink v-for="(item, index) in navItems.main" :key="item.path" :to="item.path" class="v-mega-card" :class="{ on: isActive(item.path) }" :style="{ animationDelay: `${index * 30}ms` }" @click="showMobileMenu = false">
              <span class="v-mega-icon"><component :is="item.icon" /></span>
              <b>{{ item.label }}</b>
              <ChevronRight class="v-mega-arrow" />
            </NuxtLink>
          </div>

          <p class="v-mega-label">GROW & CONFIGURE</p>
          <div class="v-mega-list">
            <NuxtLink v-for="(item, index) in navItems.more" :key="item.path" :to="item.path" class="v-mega-row" :class="{ on: isActive(item.path) }" :style="{ animationDelay: `${80 + index * 25}ms` }" @click="showMobileMenu = false">
              <span class="v-mega-icon"><component :is="item.icon" /></span>
              <b>{{ item.label }}</b>
              <ChevronRight class="v-mega-row-arrow" />
            </NuxtLink>
          </div>
        </div>

        <footer class="v-mega-footer">
          <span><i /> Erranders Vendor Network</span>
          <button type="button" @click="handleLogoutClick"><LogOut class="h-4 w-4" /> Log out</button>
        </footer>
      </div>
    </Transition>

    <!-- Main Content Area -->
    <main class="vendor-shell-main w-full overflow-x-hidden" :class="isSidebarMinimized ? 'lg:pl-20' : 'lg:pl-60'">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <section v-if="!isFullScreenRoute" class="vendor-page-hero" :class="`tone-${heroInfo.tone}`">
          <div class="vendor-hero-glow" aria-hidden="true" />
          <div class="vendor-hero-dots" aria-hidden="true" />
          <div class="vendor-hero-top">
            <span class="vendor-hero-icon"><component :is="heroInfo.icon" class="h-5 w-5" /></span>
            <span>MERCHANT WORKSPACE <i /> {{ heroDate }}</span>
            <NuxtLink to="/dashboard/notifications" class="vendor-hero-bell" aria-label="Notifications">
              <Bell class="h-4 w-4" />
              <b v-if="unreadChatCount">{{ unreadChatCount > 9 ? '9+' : unreadChatCount }}</b>
            </NuxtLink>
          </div>
          <h2>{{ heroInfo.title }}</h2>
          <p>{{ heroInfo.copy }}</p>
          <div class="vendor-hero-chips">
            <span><MapPin class="h-3.5 w-3.5" /> {{ vendorCampusName }}</span>
            <button type="button" :class="{ on: profile?.isOnline }" :disabled="isToggling" @click="handleToggleOnline"><i /> Store {{ profile?.isOnline ? 'open' : 'closed' }}</button>
          </div>
          <component :is="heroInfo.icon" class="vendor-hero-watermark" aria-hidden="true" />
        </section>
        <slot />
      </div>
    </main>

    <!-- Mobile bottom navigation -->
    <nav v-if="!isFullScreenRoute" class="vendor-bottom-tabs lg:hidden" aria-label="Main navigation">
      <NuxtLink v-for="tab in vendorTabs" :key="tab.path" :to="tab.path" class="vendor-tab" :class="{ on: isActive(tab.path) }">
        <component :is="tab.icon" class="h-[21px] w-[21px]" />
        <span>{{ tab.label }}</span>
      </NuxtLink>
      <button type="button" class="vendor-tab" :class="{ on: showMobileMenu || !hasActiveTab }" @click="showMobileMenu = true">
        <Menu class="h-[21px] w-[21px]" />
        <span>More</span>
      </button>
    </nav>

    <!-- Logout Modal -->
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="logoutModalOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
        @click.self="logoutModalOpen = false"
      >
        <div class="bg-white rounded-lg max-w-sm w-full p-6 flex flex-col items-center text-center space-y-4">
          <div class="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
            <LogOut class="w-5 h-5 text-rose-600" />
          </div>
          <div>
            <h3 class="text-base font-bold text-gray-900 mb-1">Leaving already?</h3>
            <p class="text-sm text-gray-500">You'll be signed out, but your store data is safe.</p>
          </div>
          <div class="flex gap-3 w-full pt-2">
            <button @click="logoutModalOpen = false" class="flex-1 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
            <button @click="confirmLogout" class="flex-1 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition-colors">Log Out</button>
          </div>
        </div>
      </div>
    </Transition>
    <CorePushNotificationPrompt />
    <CoreWhatsAppWidget class="vendor-whatsapp" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useUser } from '@/composables/modules/auth/user'
import { useVendorProfile, useVendorStatus } from '@/composables/modules/vendors'
import { useRouter, useRoute } from 'vue-router'
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  Wallet, 
  Settings, 
  LogOut, 
  X,
  Bell,
  Megaphone,
  Clock,
  Calendar,
  Menu,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Palette,
  Users,
  BarChart3,
  Store
} from 'lucide-vue-next'
import { useRealtimeNotifications, useUnreadChat } from '@/composables/core/useRealtimeNotifications'
import { useVendorNotifications } from '@/composables/useVendorNotifications'

useRealtimeNotifications()
const { unreadChatCount } = useUnreadChat()

const route = useRoute()
const router = useRouter()
const { user, logOut } = useUser()
const { profile, fetchProfile } = useVendorProfile()
const { requestPermissionAndRegister, listenForOrders } = useVendorNotifications()
const { toggleOnline } = useVendorStatus()

const vendorCampusName = computed(() => {
  const p = profile.value as any
  if (p?.institution?.name) return p.institution.shortName || p.institution.name
  if (p?.university) return p.university
  const u = user.value as any
  if (u?.institution?.name) return u.institution.shortName || u.institution.name
  if (u?.school) return u.school
  return 'Campus Merchant'
})

const showMobileMenu = ref(false)
const logoutModalOpen = ref(false)
const isSidebarMinimized = ref(false)
const isToggling = ref(false)

const handleToggleOnline = async () => {
  const vendorId = profile.value?.data?._id || profile.value?._id;
  if (isToggling.value || !vendorId) return;
  
  isToggling.value = true;
  try {
    await toggleOnline(vendorId);
    await fetchProfile();
  } catch (error) {
    console.error('Failed to toggle online status', error);
  } finally {
    isToggling.value = false;
  }
}

onMounted(() => {
  if (!profile.value) fetchProfile()
  if ('Notification' in window) requestPermissionAndRegister()
  listenForOrders()
})

const navItems = computed(() => {
  const isServiceProvider = profile.value?.businessType === 'service_provider';
  const isHybrid = profile.value?.businessType === 'hybrid';

  const items = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  if (isServiceProvider || isHybrid) {
    items.push({ path: '/dashboard/appointments', label: 'Appointments', icon: Clock });
    items.push({ path: '/dashboard/waitlist', label: 'Waitlist', icon: Clock }); 
    items.push({ path: '/dashboard/services', label: 'Services', icon: ClipboardList });
    items.push({ path: '/dashboard/team', label: 'Team', icon: Users });
  }

  if (!isServiceProvider || isHybrid) {
    items.push({ path: '/dashboard/orders', label: 'Orders', icon: ClipboardList });
    items.push({ path: '/dashboard/inventory', label: 'Inventory', icon: Package });
    items.push({ path: '/dashboard/pharmacy', label: 'Pharmacy', icon: Package });
    items.push({ path: '/dashboard/insights', label: 'Insights', icon: BarChart3 });
  }

  const more = [];
  if (!isServiceProvider || isHybrid) {
    more.push({ path: '/dashboard/pre-orders', label: 'Advance Orders', icon: Clock });
  }

  more.push({ path: '/dashboard/categories', label: 'Store Categories', icon: ClipboardList });

  more.push(
    { path: '/dashboard/promotions', label: 'Promotions', icon: Megaphone },
    { path: '/dashboard/chats', label: 'Chats', icon: MessageSquare },
    { path: '/dashboard/page-builder', label: 'Storefront Designer', icon: Palette },
    { path: '/dashboard/wallet', label: 'Wallet', icon: Wallet },
    { path: '/dashboard/notifications', label: 'Notifications', icon: Bell },
    { path: '/dashboard/settings', label: 'Settings', icon: Settings }
  );

  return { main: items, more };
})

const isFullScreenRoute = computed(() => route.path.startsWith('/dashboard/chats'))

const vendorTabs = computed(() => {
  const serviceOnly = profile.value?.businessType === 'service_provider'
  return [
    { path: '/dashboard', label: 'Home', icon: LayoutDashboard },
    serviceOnly
      ? { path: '/dashboard/appointments', label: 'Bookings', icon: Calendar }
      : { path: '/dashboard/orders', label: 'Orders', icon: ClipboardList },
    serviceOnly
      ? { path: '/dashboard/services', label: 'Services', icon: Store }
      : { path: '/dashboard/inventory', label: 'Inventory', icon: Package },
    { path: '/dashboard/wallet', label: 'Wallet', icon: Wallet },
  ]
})

const hasActiveTab = computed(() => vendorTabs.value.some((tab) => isActive(tab.path)))

const isDashboardPath = computed(() => route.path === '/dashboard' || route.path.startsWith('/dashboard/'))

const heroInfo = computed(() => {
  const path = route.path
  const entries = [
    { prefix: '/dashboard/appointments', title: 'Appointments', copy: 'Manage bookings, schedules and client time without the back-and-forth.', icon: Calendar },
    { prefix: '/dashboard/waitlist', title: 'Waitlist', copy: 'Keep track of students waiting for a slot and fill cancellations fast.', icon: Clock },
    { prefix: '/dashboard/services', title: 'Services', copy: 'Shape your service menu, pricing and availability.', icon: Store },
    { prefix: '/dashboard/team', title: 'Team', copy: 'Coordinate the people who keep your store running.', icon: Users },
    { prefix: '/dashboard/orders', title: 'Active Orders', copy: 'Monitor incoming orders and keep every campus delivery moving.', icon: ClipboardList },
    { prefix: '/dashboard/inventory', title: 'Inventory', copy: 'Control stock, availability and the products students see right now.', icon: Package },
    { prefix: '/dashboard/pharmacy', title: 'Pharmacy', copy: 'Review prescriptions and keep pharmacy orders compliant and ready.', icon: Package },
    { prefix: '/dashboard/insights', title: 'Insights', copy: 'See what sold, what is moving and where your next opportunity is.', icon: BarChart3 },
    { prefix: '/dashboard/pre-orders', title: 'Pre-Order Hub', copy: 'Plan ahead for scheduled and recurring customer orders.', icon: Clock },
    { prefix: '/dashboard/categories', title: 'Store Categories', copy: 'Keep your catalogue organised so students find what they need faster.', icon: ClipboardList },
    { prefix: '/dashboard/promotions', title: 'Promotions', copy: 'Create offers that turn campus attention into repeat orders.', icon: Megaphone },
    { prefix: '/dashboard/chats', title: 'Chats', copy: 'Stay close to customers and answer questions in real time.', icon: MessageSquare },
    { prefix: '/dashboard/page-builder', title: 'Storefront Designer', copy: 'Design the storefront students see when they discover your brand.', icon: Palette },
    { prefix: '/dashboard/wallet', title: 'Wallet', copy: 'Track earnings, payouts and the money moving through your store.', icon: Wallet },
    { prefix: '/dashboard/notifications', title: 'Notifications', copy: 'Never miss an order, booking or important account update.', icon: Bell },
    { prefix: '/dashboard/settings', title: 'Merchant Settings', copy: 'Fine-tune your store profile, operations and financial preferences.', icon: Settings },
    { prefix: '/dashboard/content-planner', title: 'Content Planner', copy: 'Plan promotions and content that keep your campus audience engaged.', icon: Megaphone },
    { prefix: '/dashboard/exam-mode', title: 'Exam Mode', copy: 'Pause or adjust your store around the academic calendar.', icon: Clock },
    { prefix: '/dashboard/forecasts', title: 'Forecasts', copy: 'Look ahead at demand and prepare your stock with confidence.', icon: BarChart3 },
    { prefix: '/dashboard/reschedule-requests', title: 'Reschedule Requests', copy: 'Handle booking changes without losing the customer relationship.', icon: Clock },
    { prefix: '/dashboard', title: 'Dashboard', copy: 'Your store at a glance — orders, revenue, ratings and what needs attention.', icon: LayoutDashboard },
  ]
  const found = entries.find((entry) => path.startsWith(entry.prefix)) || { title: 'Dashboard', copy: 'Your store at a glance — orders, revenue, ratings and what needs attention.', icon: LayoutDashboard }
  const tones: Record<string, string> = {
    Dashboard: 'dark',
    'Active Orders': 'orange',
    'Appointments': 'orange',
    'Inventory': 'mint',
    'Pharmacy': 'mint',
    'Services': 'mint',
    'Team': 'blue',
    'Insights': 'blue',
    'Forecasts': 'blue',
    'Wallet': 'green',
    'Merchant Settings': 'cream',
    'Store Categories': 'cream',
    'Promotions': 'coral',
    'Advance Orders': 'coral',
    'Content Planner': 'coral',
    'Notifications': 'dark',
    'Storefront Designer': 'dark',
    'Waitlist': 'cream',
    'Exam Mode': 'green',
    'Reschedule Requests': 'orange',
  }
  return { ...found, tone: tones[found.title] || 'dark' }
})

const heroDate = computed(() => new Date().toLocaleDateString('en-NG', { weekday: 'short', day: 'numeric', month: 'short' }))

const userDisplayName = computed(() => {
  if (!user.value) return 'Vendor'
  return `${user.value.firstName || ''} ${user.value.lastName || ''}`.trim() || user.value.email || 'Vendor'
})

const userInitials = computed(() => {
  if (!user.value) return 'V'
  const first = user.value.firstName || ''
  const last = user.value.lastName || ''
  return (first[0] || last[0] || user.value.email?.[0] || 'V').toUpperCase()
})

const handleLogoutClick = () => {
  logoutModalOpen.value = true
}

const isActive = (path: string) => {
  if (path === '/dashboard') return route.path === '/dashboard' || route.path === '/dashboard/'
  return route.path.startsWith(path)
}

const confirmLogout = () => {
  logOut()
  logoutModalOpen.value = false
}

watch(() => route.path, () => showMobileMenu.value = false)
</script>

<style scoped>
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.25s ease;
}
.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}


/* ===== Full-screen merchant menu ===== */
.v-mega { position: fixed; inset: 0; z-index: 80; display: flex; flex-direction: column; overflow: hidden; background: #100d0a; color: #fff; padding: 18px 16px calc(15px + env(safe-area-inset-bottom)); }
.v-mega-glow { position: fixed; top: -110px; right: -110px; width: 320px; height: 320px; border-radius: 999px; background: #f26a2e; opacity: .2; filter: blur(80px); pointer-events: none; }
.v-mega-top { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; }
.v-mega-brand { display: inline-flex; align-items: center; gap: 8px; }
.v-mega-logo { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; overflow: hidden; background: #f26a2e; color: #15100c; font-size: 13px; font-weight: 900; }
.v-mega-logo img, .v-mega-logo video { width: 100%; height: 100%; object-fit: cover; }
.v-mega-brand b { color: #d8c8b9; font-size: 8px; letter-spacing: .13em; }
.v-mega-close { display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; background: rgba(255,255,255,.06); color: #fff; }
.v-mega-identity { position: relative; z-index: 1; display: flex; align-items: center; gap: 12px; margin-top: 23px; }
.v-mega-avatar { display: grid; place-items: center; flex: none; width: 53px; height: 53px; border-radius: 16px; background: #f26a2e; color: #15100c; font-size: 18px; font-weight: 900; }
.v-mega-identity small { color: #f26a2e; font-size: 6.5px; font-weight: 900; letter-spacing: .14em; }
.v-mega-identity h2 { margin: 2px 0 0; font-size: 21px; line-height: 1.05; font-weight: 900; letter-spacing: -.045em; }
.v-mega-identity p { margin: 3px 0 0; color: #9d9083; font-size: 8px; }
.v-mega-meta { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 15px; }
.v-mega-meta > span { display: flex; align-items: center; gap: 4px; color: #b7a99a; font-size: 8px; font-weight: 700; }
.v-mega-meta button { display: flex; align-items: center; gap: 5px; border: 1px solid rgba(255,255,255,.15); border-radius: 999px; background: transparent; padding: 6px 9px; color: #d6c9bd; font: inherit; font-size: 7px; font-weight: 800; }
.v-mega-meta button i { display: block; width: 6px; height: 6px; border-radius: 999px; background: #d05a4a; }
.v-mega-meta button i.on { background: #35d06a; }
.v-mega-scroll { position: relative; z-index: 1; flex: 1; overflow-y: auto; margin-top: 17px; padding-bottom: 8px; }
.v-mega-label { margin: 13px 2px 7px; color: #8d8074; font-size: 6.5px; font-weight: 900; letter-spacing: .15em; }
.v-mega-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
.v-mega-card { position: relative; display: flex; flex-direction: column; min-height: 79px; border: 1px solid rgba(255,255,255,.12); border-radius: 11px; background: rgba(255,255,255,.035); padding: 10px; color: #fff; text-decoration: none; animation: vMegaIn .35s cubic-bezier(.16,1,.3,1) both; }
.v-mega-card.on { border-color: #f26a2e; background: rgba(242,106,46,.14); }
.v-mega-icon { display: grid; place-items: center; width: 27px; height: 27px; border-radius: 7px; background: rgba(242,106,46,.15); color: #f26a2e; }
.v-mega-icon svg { width: 14px; }
.v-mega-card b { margin-top: auto; font-size: 10px; font-weight: 800; line-height: 1.2; }
.v-mega-arrow { position: absolute; right: 9px; top: 12px; width: 12px; color: #72665b; }
.v-mega-card.on .v-mega-arrow { color: #f26a2e; }
.v-mega-settings { display: flex; align-items: center; gap: 7px; margin-top: 10px; border: 1px solid rgba(255,255,255,.12); border-radius: 9px; padding: 11px; color: #d6c9bd; font-size: 9px; font-weight: 700; text-decoration: none; }
.v-mega-settings svg:last-child { margin-left: auto; }
.v-mega-footer { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid rgba(255,255,255,.1); padding-top: 11px; color: #7d7064; font-size: 7px; }
.v-mega-footer span { display: flex; align-items: center; gap: 5px; }
.v-mega-footer i { width: 5px; height: 5px; border-radius: 999px; background: #35d06a; }
.v-mega-footer button { display: inline-flex; align-items: center; gap: 5px; border: 0; border-radius: 7px; background: rgba(255,255,255,.06); padding: 8px 10px; color: #e5a28d; font: inherit; font-size: 8px; font-weight: 800; }
@keyframes vMegaIn { from { opacity: 0; transform: translateY(9px) scale(.98); } to { opacity: 1; transform: none; } }
.v-mega-enter-active, .v-mega-leave-active { transition: opacity .22s ease; }
.v-mega-enter-from, .v-mega-leave-to { opacity: 0; }


/* ===== Mobile-first vendor app shell ===== */
.vendor-bottom-tabs {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 55;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
  border-top: 1px solid #ece6dd;
  background: rgba(255,255,255,.96);
  backdrop-filter: blur(16px);
  box-shadow: 0 -8px 25px rgba(40,25,12,.06);
}
.vendor-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  border: 0;
  border-radius: 11px;
  background: transparent;
  padding: 6px 2px;
  color: #94908a;
  font: inherit;
  font-size: 9px;
  font-weight: 750;
  text-decoration: none;
}
.vendor-tab svg { width: 21px; height: 21px; }
.vendor-tab.on { color: #f26a2e; }
.vendor-tab.on svg { stroke-width: 2.4; }
.vendor-tab:active { background: #fff3eb; }

/* The bottom tab bar is a phone control; desktop uses the sidebar. */
@media (min-width: 1024px) {
  .vendor-bottom-tabs { display: none; }
}

@media (max-width: 1023px) {
  .vendor-shell-main { padding-bottom: calc(78px + env(safe-area-inset-bottom)); }
  .vendor-shell-main > div { padding-left: 14px; padding-right: 14px; }
  .vendor-shell-main h1 { letter-spacing: -.04em; }
  .vendor-shell-main header { gap: 10px !important; }
  .vendor-shell-main header > div { min-width: 0; }
  .vendor-shell-main .overflow-x-auto { -webkit-overflow-scrolling: touch; }
  .vendor-shell-main table { min-width: 620px; }
  .vendor-shell-main input:not([type="checkbox"]):not([type="radio"]),
  .vendor-shell-main select,
  .vendor-shell-main textarea { font-size: 16px; }
  .vendor-shell-main .fixed.inset-0 { max-width: 100vw; }
}


/* ===== Mobile app bar and refined command sheet ===== */
.vendor-appbar { position: sticky; top: 0; z-index: 45; padding-top: max(8px, env(safe-area-inset-top)); background: #14110e; border-bottom: 1px solid rgba(255,255,255,.08); border-radius: 0 0 18px 18px; box-shadow: 0 8px 22px rgba(20,17,14,.16); }
.vendor-appbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 14px 10px; }
.vendor-appbar-store { display: flex; align-items: center; gap: 9px; min-width: 0; }
.vendor-appbar-logo { display: grid; place-items: center; flex: none; width: 35px; height: 35px; overflow: hidden; border-radius: 10px; background: #f26a2e; color: #15100c; font-size: 13px; font-weight: 900; }
.vendor-appbar-logo img, .vendor-appbar-logo video { width: 100%; height: 100%; object-fit: cover; }
.vendor-appbar-copy { min-width: 0; }
.vendor-appbar-copy small { display: block; color: #f26a2e; font-size: 5.5px; font-weight: 900; letter-spacing: .14em; }
.vendor-appbar-copy b { display: block; margin-top: 1px; overflow: hidden; color: #fff; font-size: 12px; font-weight: 800; text-overflow: ellipsis; white-space: nowrap; }
.vendor-appbar-actions { display: flex; align-items: center; gap: 6px; flex: none; }
.vendor-appbar-status { display: inline-flex; align-items: center; gap: 4px; border: 1px solid rgba(255,255,255,.16); border-radius: 999px; background: rgba(255,255,255,.06); padding: 6px 8px; color: #c4b6a8; font: inherit; font-size: 7px; font-weight: 800; }
.vendor-appbar-status i { width: 6px; height: 6px; border-radius: 999px; background: #d26355; }
.vendor-appbar-status.on i { background: #35d06a; box-shadow: 0 0 0 3px rgba(53,208,106,.12); }
.vendor-appbar-bell, .vendor-appbar-menu { position: relative; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 999px; }
.vendor-appbar-bell { border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.06); color: #fff; }
.vendor-appbar-bell span { position: absolute; top: -4px; right: -4px; display: grid; place-items: center; min-width: 14px; height: 14px; border-radius: 999px; background: #f26a2e; color: #15100c; font-size: 6px; font-weight: 900; }
.vendor-appbar-menu { border: 0; background: #f26a2e; color: #15100c; }
.v-mega-scroll { padding-bottom: 25px; }
.v-mega-identity { border: 1px solid rgba(255,255,255,.12); border-radius: 14px; background: rgba(255,255,255,.035); padding: 12px; }
.v-mega-label { margin-top: 19px; }
.v-mega-grid { gap: 8px; }
.v-mega-card { min-height: 86px; padding: 11px; }
.v-mega-card b { font-size: 11px; }
.v-mega-list { display: grid; gap: 1px; overflow: hidden; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; background: rgba(255,255,255,.02); }
.v-mega-row { display: flex; align-items: center; gap: 9px; padding: 11px 11px; border-bottom: 1px solid rgba(255,255,255,.08); color: #e4d9ce; font-size: 10px; font-weight: 700; text-decoration: none; animation: vMegaIn .35s cubic-bezier(.16,1,.3,1) both; }
.v-mega-row:last-child { border-bottom: 0; }
.v-mega-row.on { color: #f26a2e; }
.v-mega-row .v-mega-icon { width: 27px; height: 27px; flex: none; }
.v-mega-row-arrow { width: 14px; margin-left: auto; color: #655b51; }
.v-mega-row.on .v-mega-row-arrow { color: #f26a2e; }
.v-mega-footer { margin-top: 15px; }
@media (max-width: 1023px) { .vendor-shell-main { padding-top: 10px; } }


/* ===== Mobile page hero ===== */
.vendor-page-hero { display: none; }
@media (max-width: 1023px) {
  .vendor-page-hero { position: relative; display: block; overflow: hidden; margin: 2px 0 18px; border-radius: 20px; background: #15100c; padding: 20px 19px 18px; color: #fff; box-shadow: 0 14px 30px rgba(20,17,14,.16); }
  .vendor-hero-glow { position: absolute; right: -55px; top: -85px; width: 210px; height: 210px; border-radius: 999px; background: #f26a2e; opacity: .3; filter: blur(45px); }
  .vendor-hero-dots { position: absolute; inset: 0; opacity: .18; background-image: radial-gradient(rgba(255,255,255,.5) .7px, transparent .7px); background-size: 16px 16px; }
  .vendor-hero-top { position: relative; z-index: 1; display: flex; align-items: center; gap: 8px; color: #b9aa9c; font-size: 6.5px; font-weight: 900; letter-spacing: .13em; }
  .vendor-hero-top > span:last-child { display: inline-flex; align-items: center; gap: 5px; }
  .vendor-hero-top i { width: 3px; height: 3px; border-radius: 999px; background: #f26a2e; }
  .vendor-hero-icon { display: grid; place-items: center; width: 34px; height: 34px; border: 1px solid rgba(242,106,46,.35); border-radius: 9px; background: rgba(242,106,46,.14); color: #f26a2e; }
  .vendor-hero-icon svg { width: 17px; }
  .vendor-page-hero h2 { position: relative; z-index: 1; margin: 14px 0 0; max-width: 280px; font-size: 29px; line-height: 1; font-weight: 900; letter-spacing: -.055em; }
  .vendor-page-hero > p { position: relative; z-index: 1; max-width: 290px; margin: 8px 0 0; color: #b6a89b; font-size: 10px; line-height: 1.5; }
  .vendor-hero-chips { position: relative; z-index: 1; display: flex; flex-wrap: wrap; gap: 6px; margin-top: 15px; }
  .vendor-hero-chips span { display: inline-flex; align-items: center; gap: 4px; border: 1px solid rgba(255,255,255,.16); border-radius: 999px; background: rgba(255,255,255,.06); padding: 6px 8px; color: #d8ccc0; font-size: 7px; font-weight: 800; }
  .vendor-hero-chips span i { width: 5px; height: 5px; border-radius: 999px; background: #d26355; }
  .vendor-hero-chips span.on i { background: #35d06a; }
  .vendor-hero-watermark { position: absolute; right: -7px; bottom: -20px; width: 104px; height: 104px; color: rgba(255,255,255,.045); stroke-width: 1; transform: rotate(-8deg); }
  .vendor-shell-main h1 { display: none; }
}
</style>

<style>
@media (max-width: 1023px) {
  /* Slotted page titles are replaced by the mobile hero in the layout. */
  .vendor-shell-main h1 { display: none !important; }
}


/* ===== Per-page mobile hero treatments ===== */
@media (max-width: 1023px) {
  .vendor-shell-main { padding-top: calc(14px + env(safe-area-inset-top)); }
  .vendor-page-hero { --hero-bg: #15100c; --hero-fg: #fff; --hero-muted: #d3c4b5; --hero-accent: #f26a2e; --hero-chip-bg: rgba(255,255,255,.06); --hero-chip-border: rgba(255,255,255,.16); --hero-chip-fg: #d8ccc0; --hero-glow: rgba(242,106,46,.3); --hero-dots: rgba(255,255,255,.5); --hero-watermark: rgba(255,255,255,.045); --hero-icon-bg: rgba(242,106,46,.14); --hero-icon-border: rgba(242,106,46,.35); --hero-icon-fg: #f26a2e; background: var(--hero-bg) !important; color: var(--hero-fg) !important; }
  .vendor-page-hero.tone-orange { --hero-bg: #7b341a; --hero-fg: #fffaf5; --hero-muted: #f3d2be; --hero-accent: #ff9a5d; --hero-chip-bg: rgba(255,255,255,.08); --hero-chip-border: rgba(255,255,255,.2); --hero-chip-fg: #fbe4d5; --hero-glow: rgba(242,106,46,.35); --hero-dots: rgba(255,255,255,.14); --hero-watermark: rgba(255,255,255,.06); --hero-icon-bg: rgba(255,255,255,.1); --hero-icon-border: rgba(255,255,255,.2); --hero-icon-fg: #ffb48a; }
  .vendor-page-hero.tone-mint { --hero-bg: #e9faec; --hero-fg: #17452a; --hero-muted: #3e6650; --hero-accent: #247a43; --hero-chip-bg: rgba(36,122,67,.07); --hero-chip-border: rgba(36,122,67,.2); --hero-chip-fg: #28623e; --hero-glow: rgba(53,187,105,.25); --hero-dots: rgba(36,122,67,.15); --hero-watermark: rgba(36,122,67,.08); --hero-icon-bg: #fff; --hero-icon-border: #cfe8d7; --hero-icon-fg: #2f8a4c; }
  .vendor-page-hero.tone-blue { --hero-bg: #eaf2ff; --hero-fg: #1d3558; --hero-muted: #435d7d; --hero-accent: #356fa7; --hero-chip-bg: rgba(53,111,167,.07); --hero-chip-border: rgba(53,111,167,.2); --hero-chip-fg: #315a86; --hero-glow: rgba(94,145,217,.28); --hero-dots: rgba(53,111,167,.15); --hero-watermark: rgba(53,111,167,.08); --hero-icon-bg: #fff; --hero-icon-border: #c9dcf5; --hero-icon-fg: #356fa7; }
  .vendor-page-hero.tone-cream { --hero-bg: #fff4e8; --hero-fg: #3e2415; --hero-muted: #654b38; --hero-accent: #c25622; --hero-chip-bg: rgba(194,86,34,.06); --hero-chip-border: rgba(194,86,34,.18); --hero-chip-fg: #a04a21; --hero-glow: rgba(242,106,46,.2); --hero-dots: rgba(150,90,45,.14); --hero-watermark: rgba(150,90,45,.08); --hero-icon-bg: #fff; --hero-icon-border: #f0d6c4; --hero-icon-fg: #d85a19; }
  .vendor-page-hero.tone-green { --hero-bg: #173d2c; --hero-fg: #fff; --hero-muted: #cae3d5; --hero-accent: #f26a2e; --hero-chip-bg: rgba(255,255,255,.07); --hero-chip-border: rgba(255,255,255,.16); --hero-chip-fg: #d6e7dd; --hero-glow: rgba(53,187,105,.25); --hero-dots: rgba(255,255,255,.14); --hero-watermark: rgba(255,255,255,.05); --hero-icon-bg: rgba(53,187,105,.16); --hero-icon-border: rgba(53,187,105,.3); --hero-icon-fg: #62d88a; }
  .vendor-page-hero.tone-coral { --hero-bg: #ffe8df; --hero-fg: #4b2013; --hero-muted: #6a4130; --hero-accent: #d8561f; --hero-chip-bg: rgba(216,86,31,.06); --hero-chip-border: rgba(216,86,31,.2); --hero-chip-fg: #b34a20; --hero-glow: rgba(242,106,46,.22); --hero-dots: rgba(160,80,50,.14); --hero-watermark: rgba(160,80,50,.08); --hero-icon-bg: #fff; --hero-icon-border: #f2cfc1; --hero-icon-fg: #d8561f; }
  .vendor-hero-glow { background: var(--hero-glow); }
  .vendor-hero-dots { background-image: radial-gradient(var(--hero-dots) .7px, transparent .7px); }
  .vendor-hero-top, .vendor-hero-top > span:last-of-type { color: var(--hero-muted); }
  .vendor-hero-top i { background: var(--hero-accent); }
  .vendor-hero-icon { border-color: var(--hero-icon-border); background: var(--hero-icon-bg); color: var(--hero-icon-fg); }
  .vendor-page-hero h2 { color: var(--hero-fg); }
  .vendor-page-hero > p { color: var(--hero-muted); }
  .vendor-hero-chips span, .vendor-hero-chips button { border-color: var(--hero-chip-border) !important; background: var(--hero-chip-bg) !important; color: var(--hero-chip-fg) !important; }
  .vendor-hero-chips button { display: inline-flex; align-items: center; gap: 4px; border-radius: 999px; padding: 6px 8px; cursor: pointer; font: inherit; font-size: 7px; font-weight: 800; }
  .vendor-hero-watermark { color: var(--hero-watermark); }
  .vendor-hero-bell { display: grid; place-items: center; position: relative; width: 31px; height: 31px; margin-left: auto; border: 1px solid var(--hero-chip-border); border-radius: 999px; background: var(--hero-chip-bg); color: var(--hero-fg); }
  .vendor-hero-bell b { position: absolute; top: -4px; right: -4px; display: grid; place-items: center; min-width: 14px; height: 14px; border-radius: 999px; background: #f26a2e; color: #17110c; font-size: 6px; font-weight: 900; }
}


/* ===== White merchant command sheet ===== */
.v-mega { background: #fffdf9; color: #17110c; border-radius: 24px 24px 0 0; }
.v-mega-glow { background: #f26a2e; opacity: .1; }
.v-mega-top { padding-bottom: 4px; }
.v-mega-brand b { color: #8b7d70; }
.v-mega-close { border-color: #e4d9cc; background: #fff; color: #17110c; }
.v-mega-identity { margin-top: 17px; border: 1px solid #eadfd2; border-radius: 16px; background: #fff; padding: 13px; box-shadow: 0 10px 25px rgba(70,45,20,.06); }
.v-mega-avatar { box-shadow: 0 8px 18px rgba(242,106,46,.24); }
.v-mega-identity small { color: #b34c20; }
.v-mega-identity h2 { color: #17110c; }
.v-mega-identity p { color: #8c7f72; }
.v-mega-meta > span { color: #655b51; }
.v-mega-meta button { border-color: #e3d8ca; background: #fff; color: #5d5146; }
.v-mega-label { color: #9a8c7e; }
.v-mega-card { border-color: #e8ddd0; background: #fff; color: #17110c; box-shadow: 0 5px 14px rgba(60,38,18,.04); }
.v-mega-card.on { border-color: #f26a2e; background: #fff4ea; }
.v-mega-icon { background: #fff1e5; color: #d95b20; }
.v-mega-card.on .v-mega-icon { background: #f26a2e; color: #fff; }
.v-mega-arrow { color: #b3a698; }
.v-mega-list { border-color: #e8ddd0; background: #fff; box-shadow: 0 5px 14px rgba(60,38,18,.04); }
.v-mega-row { border-bottom-color: #f0e7dc; color: #493f36; }
.v-mega-row.on { color: #d95b20; }
.v-mega-row-arrow { color: #b6a99b; }
.v-mega-footer { border-top-color: #e8ddd0; color: #8d8073; }
.v-mega-footer button { background: #fff1e8; color: #c55324; }
.v-mega-scroll { padding-bottom: 30px; }

/* Keep support above the tab bar on phones instead of covering Home. */
@media (max-width: 1023px) {
  .vendor-whatsapp { bottom: calc(84px + env(safe-area-inset-bottom)) !important; left: 14px !important; z-index: 54 !important; }
}
</style>

<style scoped>
/* White mobile command sheet. Kept scoped so these rules win over the dark base. */
.v-mega { background: #fffdf9 !important; color: #17110c !important; }
.v-mega-glow { opacity: .12; }
.v-mega-brand b { color: #8b7d70 !important; }
.v-mega-close { border-color: #e4d9cc !important; background: #fff !important; color: #17110c !important; }
.v-mega-identity { border: 1px solid #eadfd2; border-radius: 16px; background: #fff; padding: 13px; box-shadow: 0 10px 25px rgba(70,45,20,.06); }
.v-mega-identity small { color: #b34c20; }
.v-mega-identity h2 { color: #17110c; }
.v-mega-identity p { color: #8c7f72; }
.v-mega-meta > span { color: #655b51; }
.v-mega-meta button { border-color: #e3d8ca; background: #fff; color: #5d5146; }
.v-mega-label { color: #9a8c7e; }
.v-mega-card { border-color: #e8ddd0; background: #fff; color: #17110c; box-shadow: 0 5px 14px rgba(60,38,18,.04); }
.v-mega-card.on { border-color: #f26a2e; background: #fff4ea; }
.v-mega-icon { background: #fff1e5; color: #d95b20; }
.v-mega-card.on .v-mega-icon { background: #f26a2e; color: #fff; }
.v-mega-arrow { color: #b3a698; }
.v-mega-list { border-color: #e8ddd0; background: #fff; box-shadow: 0 5px 14px rgba(60,38,18,.04); }
.v-mega-row { border-bottom-color: #f0e7dc; color: #493f36; }
.v-mega-row.on { color: #d95b20; }
.v-mega-row-arrow { color: #b6a99b; }
.v-mega-footer { border-top-color: #e8ddd0; color: #8d8073; }
.v-mega-footer button { background: #fff1e8; color: #c55324; }


/* ===== Stronger mobile readability across redesigned pages ===== */
@media (max-width: 1023px) {
  .vendor-page-hero > p { font-weight: 650; font-size: 10.5px; }
  .vendor-page-hero h2 { font-weight: 900; }
  .vendor-hero-top { font-size: 7px; font-weight: 900; }
  .vendor-hero-chips span, .vendor-hero-chips button { font-size: 8px; font-weight: 800; }
  .vendor-shell-main h2, .vendor-shell-main h3, .vendor-shell-main h4 { font-weight: 900 !important; }
  .vendor-shell-main .text-gray-400 { color: #716559 !important; font-weight: 600; }
  .vendor-shell-main .text-gray-500 { color: #5b5147 !important; font-weight: 600; }
}
</style>
