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
import { onMounted, ref } from 'vue';
import { GATEWAY_ENDPOINT_WITH_AUTH as api } from '@/api_factory/axios.config';

/** The pharmacy's own numbers. Read-only: nothing here changes an order. */
const days = ref(30);
const loading = ref(true);
const data = ref<any>(null);

const load = async () => {
  loading.value = true;
  try {
    const res = await api.get(`/insights/vendor?days=${days.value}`);
    data.value = res?.data || null;
  } catch {
    data.value = null;
  } finally {
    loading.value = false;
  }
};

onMounted(load);
</script>
