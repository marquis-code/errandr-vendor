<template>
  <div class="mx-auto w-full max-w-5xl space-y-4 pb-24">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="text-lg font-black tracking-tight text-gray-900">Insights</h1>
        <p class="mt-0.5 text-[11.5px] text-gray-500">What sold, what is missing, how fast you answer.</p>
      </div>
      <div class="flex items-center gap-1 rounded-lg border border-gray-200 p-0.5">
        <button v-for="d in [7, 30, 90]" :key="d" class="rounded-md px-2.5 py-1 text-[11px] font-bold"
          :class="days === d ? 'bg-gray-900 text-white' : 'text-gray-600'" @click="days = d; load()">
          {{ d }}d
        </button>
      </div>
    </div>

    <div v-if="loading" class="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-400">Loading…</div>

    <template v-else-if="data">
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div class="rounded-xl border border-gray-100 bg-white p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Revenue</p>
          <p class="mt-0.5 text-lg font-black text-gray-900">₦{{ Number(data.orders.revenue).toLocaleString() }}</p>
          <p class="text-[10.5px] text-gray-500">{{ data.orders.count }} orders</p>
        </div>
        <div class="rounded-xl border border-gray-100 bg-white p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Consultations</p>
          <p class="mt-0.5 text-lg font-black text-gray-900">₦{{ Number(data.consultations.revenue).toLocaleString() }}</p>
          <p class="text-[10.5px] text-gray-500">{{ data.consultations.count }} paid</p>
        </div>
        <div class="rounded-xl border border-gray-100 bg-white p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">First reply</p>
          <p class="mt-0.5 text-lg font-black text-gray-900">
            {{ data.speed.medianFirstReplyMinutes === null ? '—' : data.speed.medianFirstReplyMinutes + ' min' }}
          </p>
          <p class="text-[10.5px] text-gray-500">{{ data.speed.unanswered }} open threads</p>
        </div>
        <div class="rounded-xl border border-gray-100 bg-white p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Rx review</p>
          <p class="mt-0.5 text-lg font-black text-gray-900">
            {{ data.speed.medianPrescriptionReviewMinutes === null ? '—' : data.speed.medianPrescriptionReviewMinutes + ' min' }}
          </p>
          <p class="text-[10.5px] text-gray-500">median to approve</p>
        </div>
      </div>

      <div class="grid gap-3 sm:grid-cols-2">
        <section class="rounded-2xl border border-gray-100 bg-white p-4">
          <h2 class="text-sm font-black text-gray-900">Best sellers</h2>
          <p v-if="!data.topProducts.length" class="mt-2 text-[11.5px] text-gray-500">No sales in this window.</p>
          <div v-for="p in data.topProducts" :key="p.name" class="mt-2 flex items-center justify-between gap-2">
            <p class="min-w-0 truncate text-[12px] font-semibold text-gray-800">{{ p.name }}</p>
            <p class="shrink-0 text-[11.5px] font-bold text-gray-900">₦{{ Number(p.revenue).toLocaleString() }}</p>
          </div>
        </section>

        <section class="rounded-2xl border border-gray-100 bg-white p-4">
          <h2 class="text-sm font-black text-gray-900">Asked for, not found</h2>
          <p class="mt-0.5 text-[10.5px] text-gray-500">Searches that returned nothing — demand you could stock.</p>
          <p v-if="!data.zeroResultSearches.length" class="mt-2 text-[11.5px] text-gray-500">No empty searches in this window.</p>
          <div v-for="s in data.zeroResultSearches" :key="s.term" class="mt-1.5 flex items-center justify-between gap-2">
            <p class="min-w-0 truncate text-[12px] font-semibold text-gray-800">{{ s.term }}</p>
            <p class="shrink-0 text-[11px] font-bold text-gray-500">{{ s.count }}×</p>
          </div>
        </section>

        <section class="rounded-2xl border border-gray-100 bg-white p-4">
          <h2 class="text-sm font-black text-gray-900">Stock attention</h2>
          <p class="mt-0.5 text-[10.5px] text-gray-500">{{ data.stock.outOfStockCount }} out · {{ data.stock.lowStockCount }} low</p>
          <p v-for="s in data.stock.lowStock" :key="'l-' + s.name" class="mt-1 text-[11.5px] text-amber-800">
            {{ s.name }} — {{ s.left }} left
          </p>
          <p v-for="s in data.stock.outOfStock" :key="'o-' + s.name" class="mt-1 text-[11.5px] text-rose-700">
            {{ s.name }} — out of stock
          </p>
          <p v-if="!data.stock.lowStock.length && !data.stock.outOfStock.length" class="mt-2 text-[11.5px] text-emerald-700">
            Everything is stocked.
          </p>
        </section>

        <section class="rounded-2xl border border-gray-100 bg-white p-4">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-sm font-black text-gray-900">Ratings</h2>
            <span v-if="data.ratings.average" class="text-[13px] font-black text-gray-900">
              {{ data.ratings.average }} <span class="text-[10px] font-bold text-gray-400">/ 5</span>
            </span>
          </div>
          <p class="mt-0.5 text-[10.5px] text-gray-500">{{ data.ratings.count }} review{{ data.ratings.count === 1 ? '' : 's' }} in this window</p>
          <div v-for="d in data.ratings.distribution" :key="d.star" class="mt-1 flex items-center gap-2">
            <span class="w-6 text-[10.5px] font-bold text-gray-500">{{ d.star }}★</span>
            <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
              <div class="h-full rounded-full bg-amber-400" :style="{ width: data.ratings.count ? (d.count / data.ratings.count) * 100 + '%' : '0%' }" />
            </div>
            <span class="w-5 text-right text-[10px] text-gray-400">{{ d.count }}</span>
          </div>
          <p v-if="!data.ratings.count" class="mt-2 text-[11.5px] text-gray-500">No reviews yet — ask after delivery.</p>
        </section>

        <section class="rounded-2xl border border-gray-100 bg-white p-4">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-sm font-black text-gray-900">What to buy next</h2>
            <label class="flex items-center gap-1 text-[10px] font-bold text-gray-500">
              Lead
              <input v-model.number="leadDays" type="number" min="1" max="60" class="w-12 rounded-md border border-gray-200 px-1.5 py-1 text-[11px] font-bold text-gray-800" @change="saveLeadTime" />
              days
            </label>
          </div>
          <p v-if="!data.reorder.length" class="mt-2 text-[11.5px] text-gray-500">
            Nothing needs ordering — or not enough sales history yet.
          </p>
          <div v-for="r in data.reorder" :key="r.productId" class="mt-2 rounded-lg bg-gray-50 px-2.5 py-2">
            <div class="flex items-center justify-between gap-2">
              <p class="min-w-0 truncate text-[12px] font-bold text-gray-900">{{ r.product }}</p>
              <p class="shrink-0 text-[12px] font-black text-[#FF5C1A]">order {{ r.suggested }}</p>
            </div>
            <p class="text-[10.5px] text-gray-500">
              {{ r.onShelf }} on shelf · {{ r.perDay }}/day · {{ r.reason }}
            </p>
          </div>
        </section>

        <section class="rounded-2xl border border-gray-100 bg-white p-4 sm:col-span-2">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-black text-gray-900">Stock history</h2>
              <p class="mt-0.5 text-[10.5px] text-gray-500">Every change, who or what caused it, and what the count was before.</p>
            </div>
            <button class="rounded-md border border-gray-200 px-2 py-1 text-[10.5px] font-bold text-gray-600" @click="loadHistory">
              Refresh
            </button>
          </div>

          <p v-if="!history.length" class="mt-2 text-[11.5px] text-gray-500">No movements recorded yet.</p>
          <div v-for="m in history" :key="m.id" class="mt-1.5 flex items-center justify-between gap-3 border-b border-gray-50 pb-1.5 last:border-0">
            <div class="min-w-0">
              <p class="truncate text-[11.5px] font-semibold text-gray-800">
                {{ m.product }}<span v-if="m.variant" class="text-gray-500"> · {{ m.variant }}</span>
              </p>
              <p class="text-[10px] text-gray-400">{{ m.reason }} · {{ new Date(m.at).toLocaleString() }}</p>
            </div>
            <p class="shrink-0 text-[11.5px] font-black" :class="m.delta < 0 ? 'text-rose-600' : 'text-emerald-700'">
              {{ m.delta > 0 ? '+' : '' }}{{ m.delta }}
              <span class="ml-1 text-[10px] font-medium text-gray-400">{{ m.before }} → {{ m.after }}</span>
            </p>
          </div>
        </section>

        <section class="rounded-2xl border border-gray-100 bg-white p-4">
          <h2 class="text-sm font-black text-gray-900">Where the money went</h2>
          <div class="mt-2 space-y-1.5 text-[11.5px]">
            <div class="flex justify-between"><span class="text-gray-500">Consultation prices</span><span class="font-bold text-gray-900">₦{{ Number(data.consultations.revenue).toLocaleString() }}</span></div>
            <div class="flex justify-between"><span class="text-gray-500">Your payout</span><span class="font-bold text-emerald-700">₦{{ Number(data.consultations.payout).toLocaleString() }}</span></div>
            <div class="flex justify-between"><span class="text-gray-500">Platform fees + commission</span><span class="font-bold text-gray-900">₦{{ Number(data.consultations.platformFees).toLocaleString() }}</span></div>
            <div class="flex justify-between"><span class="text-gray-500">Refunded orders</span><span class="font-bold text-gray-900">{{ data.orders.refunds }}</span></div>
            <div class="flex justify-between"><span class="text-gray-500">Average order</span><span class="font-bold text-gray-900">₦{{ Number(data.orders.averageOrder).toLocaleString() }}</span></div>
          </div>
        </section>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'vendor' })
import { onMounted, ref } from 'vue';
import { GATEWAY_ENDPOINT_WITH_AUTH as api } from '@/api_factory/axios.config';

/** The pharmacy's own numbers. Read-only: nothing here changes an order. */
const days = ref(30);
const loading = ref(true);
const data = ref<any>(null);
const history = ref<any[]>([]);
const leadDays = ref(7);

const loadHistory = async () => {
  try {
    const res = await api.get(`/insights/vendor/stock-history?days=${days.value}`);
    history.value = res?.data || [];
  } catch {
    history.value = [];
  }
};

const saveLeadTime = async () => {
  try {
    await api.put('/insights/vendor/lead-time', { days: leadDays.value });
    await load();
  } catch {
    // keep the old figure; suggestions still render
  }
};

const load = async () => {
  loading.value = true;
  try {
    const res = await api.get(`/insights/vendor?days=${days.value}`);
    data.value = res?.data || null;
    if (data.value?.reorder?.[0]?.leadDays) leadDays.value = data.value.reorder[0].leadDays;
    await loadHistory();
  } catch {
    data.value = null;
  } finally {
    loading.value = false;
  }
};

onMounted(load);
</script>
