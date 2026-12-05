<template>
  <div class="mx-auto w-full max-w-6xl space-y-4 pb-24 pt-1 sm:space-y-5 sm:px-6">
    <!-- Header: the numbers live in the title row, not in two cards that take a screen above the work. -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h1 class="text-lg font-black tracking-tight text-gray-900">Pharmacy</h1>
        <p class="mt-0.5 text-[11.5px] text-gray-500">
          Questions, prescriptions and dispatching — one queue.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-full px-2.5 py-1 text-[10.5px] font-bold"
          :class="unanswered ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-500'">
          {{ unanswered }} unanswered
        </span>
        <span class="rounded-full bg-gray-100 px-2.5 py-1 text-[10.5px] font-bold text-gray-600">
          {{ threads.length }} conversations
        </span>
        <span class="rounded-full px-2.5 py-1 text-[10.5px] font-bold"
          :class="prescriptions.length ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'">
          {{ prescriptions.length }} prescriptions
        </span>
        <button class="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-bold text-gray-700 hover:bg-gray-50"
          @click="load(); loadPrescriptions()">
          Refresh
        </button>
      </div>
    </div>

    <!-- What the pharmacist charges for time. Managed in a modal: this is configuration, not a queue. -->
    <section class="rounded-2xl border border-gray-100 bg-white">
      <div class="flex items-center justify-between gap-2 border-b border-gray-50 px-4 py-3">
        <div>
          <h2 class="text-sm font-black text-gray-900">Consultations</h2>
          <p class="mt-0.5 text-[11px] text-gray-500">Charge for a pharmacist's time, or offer it free.</p>
        </div>
        <button class="rounded-lg bg-gray-900 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-gray-800" @click="openConsultModal()">
          Add
        </button>
      </div>

      <p v-if="!consultations.length" class="px-4 py-5 text-center text-[11.5px] text-gray-500">
        No consultations yet. Add one and it appears on your storefront for students to book.
      </p>

      <div v-for="c in consultations" :key="c._id" class="flex items-center justify-between gap-3 border-t border-gray-50 px-4 py-2.5">
        <div class="min-w-0">
          <p class="truncate text-[12.5px] font-bold text-gray-900">
            {{ c.title }}
            <span v-if="!c.isActive" class="ml-1 rounded bg-gray-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-gray-500">paused</span>
          </p>
          <p class="text-[10.5px] text-gray-500">
            {{ c.durationMinutes }} min · {{ c.mode === 'in_person' ? 'in person' : c.mode }} ·
            {{ Number(c.price) > 0 ? '₦' + Number(c.price).toLocaleString() : 'Free' }}
          </p>
        </div>
        <div class="flex shrink-0 items-center gap-1.5">
          <button class="rounded-md border border-gray-200 px-2 py-1 text-[10.5px] font-bold text-gray-600"
            @click="toggleConsultation(c)">{{ c.isActive ? 'Pause' : 'Activate' }}</button>
          <button class="rounded-md border border-gray-200 px-2 py-1 text-[10.5px] font-bold text-gray-700"
            @click="openConsultModal(c)">Edit</button>
          <button class="rounded-md px-1.5 py-1 text-[10.5px] font-bold text-rose-600" @click="deleteConsultation(c)">Delete</button>
        </div>
      </div>
    </section>

    <!-- Prescription approvals: the medicine cannot be dispatched until this is cleared. -->
    <section class="space-y-2">
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-black tracking-tight text-gray-900">Prescriptions to review</h2>
        <span class="rounded-full px-2 py-0.5 text-[10px] font-bold"
          :class="prescriptions.length ? 'bg-rose-50 text-rose-700' : 'bg-gray-100 text-gray-500'">
          {{ prescriptions.length }} waiting
        </span>
      </div>

      <p v-if="!prescriptions.length" class="rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 p-6 text-center text-xs text-gray-500">
        Nothing waiting. An order that contains a medicine needing a prescription appears here before it can be dispatched.
      </p>

      <div v-for="o in prescriptions" :key="o.id" class="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="font-mono text-[11px] text-gray-500">{{ o.orderNumber }}</p>
            <p class="text-sm font-bold text-gray-900">₦{{ Number(o.total).toLocaleString() }}</p>
            <p class="text-[11px] text-gray-500">{{ timeAgo(o.createdAt) }}</p>
          </div>
          <span class="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">awaiting review</span>
        </div>

        <a v-if="o.prescriptionImage" :href="o.prescriptionImage" target="_blank" rel="noopener"
          class="block text-[11px] font-bold text-emerald-700 underline">
          Open the uploaded prescription
        </a>
        <p v-else class="text-[11px] text-gray-500">No image attached.</p>

        <!-- Proof for the customer: the sealed pack, photographed before it leaves the counter. -->
        <div class="rounded-xl border border-amber-200 bg-white p-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="text-[11px] font-bold text-gray-800">Sealed pack photo</p>
              <p class="text-[10px] text-gray-500">The customer sees this before it arrives.</p>
            </div>
            <label class="shrink-0 cursor-pointer rounded-lg border border-amber-300 px-2.5 py-1.5 text-[10.5px] font-bold text-amber-800">
              {{ uploadingProof === o.id ? 'Uploading…' : 'Attach' }}
              <input type="file" accept="image/*" class="hidden" :disabled="uploadingProof === o.id" @change="uploadProof(o, $event)" />
            </label>
          </div>
          <img v-if="proofByOrder[o.id]" :src="proofByOrder[o.id]" alt="Sealed pack" class="mt-2 max-h-32 rounded-lg object-cover" />
        </div>

        <input v-model="rxNotes[o.id]" placeholder="Note (required to reject)"
          class="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500" />

        <div class="flex gap-2">
          <button class="flex-1 rounded-lg bg-emerald-600 py-2 text-xs font-bold text-white disabled:opacity-50"
            :disabled="reviewing === o.id" @click="review(o, 'approved')">Approve and release</button>
          <button class="flex-1 rounded-lg border border-rose-200 bg-white py-2 text-xs font-bold text-rose-600 disabled:opacity-50"
            :disabled="reviewing === o.id" @click="review(o, 'rejected')">Reject</button>
        </div>
      </div>
    </section>

    <div v-if="loading" class="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-400">
      Loading questions…
    </div>

    <div v-else-if="!threads.length" class="rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 p-10 text-center">
      <p class="text-sm font-bold text-gray-900">No questions yet</p>
      <p class="mx-auto mt-1 max-w-sm text-xs text-gray-500">
        When a customer asks about a medicine before buying, it appears here. They are also notified on WhatsApp.
      </p>
    </div>

    <div v-else class="space-y-3">
      <!--
        Grouped by customer.

        Each medicine is its own conversation, which is right for the clinical record and noisy as a list: one student asking about
        three medicines pushed two other customers off the screen. The threads stay separate objects — this is only how they are
        presented — and a group opens to the conversation you pick.
      -->
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex gap-1.5">
          <button
            v-for="tab in threadTabs"
            :key="tab.id"
            type="button"
            class="rounded-full px-2.5 py-1 text-[10.5px] font-bold transition"
            :class="threadFilter === tab.id ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600'"
            @click="threadFilter = tab.id"
          >{{ tab.label }}</button>
        </div>
        <input
          v-model="customerSearch"
          type="search"
          placeholder="Find a customer"
          class="w-40 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-[11px] outline-none focus:border-emerald-500"
        />
      </div>

      <p v-if="!visibleGroups.length" class="rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 p-6 text-center text-[11.5px] text-gray-500">
        {{ customerSearch ? 'No customer matches that name or number.' : 'Nothing in this view.' }}
      </p>

      <div v-for="group in visibleGroups" :key="group.key" class="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        <button class="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-50" @click="toggleGroup(group.key)">
          <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gray-100 text-[12px] font-black text-gray-600">
            {{ group.initials }}
          </span>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <p class="truncate text-sm font-bold text-gray-900">{{ group.name }}</p>
              <span v-if="group.openCount > 0" class="shrink-0 rounded-full bg-amber-50 px-1.5 py-0.5 text-[9.5px] font-bold uppercase text-amber-700">
                {{ group.openCount }} open
              </span>
            </div>
            <p class="mt-0.5 truncate text-[11px] text-gray-500">
              {{ group.threads[0]?.subject }}
              <span class="text-gray-300">·</span>
              {{ group.threads.length }} thread{{ group.threads.length === 1 ? '' : 's' }}
              <span class="text-gray-300">·</span>
              {{ group.lastActivity }}
            </p>
            <p v-if="group.phone" class="mt-0.5 truncate text-[10.5px] font-mono text-gray-400">{{ group.phone }}</p>
          </div>
          <ChevronDown class="h-4 w-4 shrink-0 text-gray-400 transition-transform" :class="openGroups[group.key] ? 'rotate-180' : ''" />
        </button>

        <div v-if="openGroups[group.key]" class="divide-y divide-gray-50 border-t border-gray-50">
      <div v-for="t in group.threads" :key="t._id" class="bg-white">
        <button class="flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-gray-50" @click="toggle(t._id)">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase"
                :class="t.status === 'open'
                  ? 'bg-amber-50 text-amber-700'
                  : t.status === 'closed'
                    ? 'bg-gray-100 text-gray-600'
                    : 'bg-emerald-50 text-emerald-700'">
                {{ t.status }}
              </span>
              <p class="truncate text-sm font-bold text-gray-900">{{ t.subject }}</p>
              <span v-if="t.pingCount" class="shrink-0 rounded-full bg-rose-50 px-1.5 py-0.5 text-[9px] font-bold uppercase text-rose-700">
                pinged {{ t.pingCount }}×
              </span>
            </div>
            <p class="mt-0.5 text-[11px] text-gray-500">
              {{ t.messages?.length || 0 }} message{{ (t.messages?.length || 0) === 1 ? '' : 's' }}
              · {{ timeAgo(t.lastMessageAt) }}
            </p>
          </div>
          <ChevronDown class="mt-0.5 h-4 w-4 shrink-0 text-gray-400 transition-transform" :class="expanded === t._id ? 'rotate-180' : ''" />
        </button>

        <div v-if="expanded === t._id" class="border-t border-gray-50 p-4 space-y-3">
          <div class="space-y-2">
            <div v-for="(m, i) in t.messages" :key="i"
              class="max-w-[85%] rounded-xl px-3 py-2 text-sm"
              :class="m.sender === 'pharmacist' ? 'ml-auto bg-emerald-50 text-emerald-900' : 'bg-gray-50 text-gray-800'">
              <p class="text-[10px] font-bold uppercase tracking-wider opacity-60">{{ m.sender }}</p>
              <div v-if="m.attachments?.length" class="mt-1 space-y-1.5">
                <template v-for="(a, ai) in m.attachments" :key="ai">
                  <img
                    v-if="a.type !== 'file'"
                    :src="a.url"
                    alt="Attachment"
                    class="max-h-44 max-w-full cursor-zoom-in rounded-lg object-cover"
                    @click="openAttachment(a.url)"
                  />
                  <a v-else :href="a.url" target="_blank" rel="noopener" class="text-[11px] font-bold underline">
                    {{ a.name || 'Attachment' }}
                  </a>
                </template>
              </div>
              <p v-if="m.body && m.body !== 'Photo'" class="mt-0.5 whitespace-pre-line">{{ m.body }}</p>
            </div>
          </div>

          <!-- A paid call or visit is a session with a time, not a thread that never ends. -->
          <div v-if="t.consultation" class="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="text-[11px] font-black text-emerald-900">
                  {{ t.consultation.mode === 'call' ? 'Phone consultation' : t.consultation.mode === 'video' ? 'Video consultation' : t.consultation.mode === 'in_person' ? 'In-person visit' : 'Chat consultation' }}
                  · {{ t.consultation.minutes }} min
                </p>
                <p class="mt-0.5 text-[10.5px] text-emerald-800">
                  <span v-if="t.consultation.scheduledAt">{{ formatWhen(t.consultation.scheduledAt) }} · </span>
                  <span class="font-bold uppercase">{{ t.consultation.status }}</span>
                  <span v-if="t.consultation.amount"> · ₦{{ Number(t.consultation.amount).toLocaleString() }}</span>
                  <span v-if="t.consultation.mode === 'in_person' && t.consultation.checkInCode"> · code {{ t.consultation.checkInCode }}</span>
                </p>
                <p v-if="t.consultation.checkedInAt" class="text-[10px] font-bold text-emerald-700">
                  Checked in {{ formatWhen(t.consultation.checkedInAt) }}
                </p>
                <button
                  v-if="t.consultation.videoRoom"
                  type="button"
                  class="mt-1 inline-flex items-center gap-1 rounded-md bg-[#0B5FFF] px-2 py-1 text-[10px] font-bold text-white"
                  @click="joinVideo(t)"
                >Join video room</button>
              </div>
              <div class="flex shrink-0 flex-col gap-1">
                <button
                  v-if="t.consultation.mode !== 'chat' && t.consultation.status === 'paid'"
                  class="rounded-md bg-emerald-600 px-2.5 py-1.5 text-[10.5px] font-bold text-white"
                  @click="startSession(t)"
                >Start session</button>
                <button
                  v-if="t.consultation.mode !== 'chat' && t.consultation.status === 'in_progress'"
                  class="rounded-md bg-gray-900 px-2.5 py-1.5 text-[10.5px] font-bold text-white"
                  @click="completeSession(t)"
                >Complete</button>
              </div>
            </div>
          </div>

          <div v-if="t.customer?.phone" class="text-[11px] text-gray-500">
            Customer phone: <span class="font-mono font-semibold text-gray-700">{{ t.customer.phone }}</span>
          </div>

          <template v-if="t.status !== 'closed'">
            <textarea v-model="drafts[t._id]" rows="3" placeholder="Type your answer as the pharmacist…"
              class="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:bg-white" />

            <div v-if="pendingFor(t._id).length" class="flex flex-wrap gap-1.5">
              <div v-for="(a, i) in pendingFor(t._id)" :key="a.url" class="relative">
                <img :src="a.url" alt="" class="h-14 w-14 rounded-lg object-cover" />
                <button type="button" class="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-gray-900 text-white"
                  @click="pendingFor(t._id).splice(i, 1)">×</button>
              </div>
            </div>

            <div v-if="emojiFor === t._id" class="flex flex-wrap gap-1 rounded-xl bg-gray-50 p-2">
              <button v-for="e in EMOJIS" :key="e" type="button" class="grid h-8 w-8 place-items-center rounded-lg text-lg hover:bg-white"
                @click="drafts[t._id] = (drafts[t._id] || '') + e">{{ e }}</button>
            </div>

            <div class="flex items-center gap-1">
              <label class="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-gray-500 hover:bg-gray-50">
                <ImagePlus class="h-4 w-4" />
                <input type="file" accept="image/*" class="hidden" @change="onAttach(t, $event)" />
              </label>
              <button type="button" class="grid h-9 w-9 place-items-center rounded-lg text-gray-500 hover:bg-gray-50"
                @click="emojiFor = emojiFor === t._id ? null : t._id">🙂</button>
              <span v-if="uploadingFor === t._id" class="text-[10px] font-semibold text-gray-400">Uploading…</span>
            </div>

            <div class="flex flex-col gap-2 sm:flex-row">
              <button class="flex-1 rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white disabled:opacity-50"
                :disabled="sending === t._id" @click="send(t)">
                {{ sending === t._id ? 'Sending…' : 'Send reply' }}
              </button>
              <button
                class="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50"
                :disabled="closing === t._id"
                @click="closeThread(t)"
              >
                {{ closing === t._id ? 'Closing…' : 'Close conversation' }}
              </button>
            </div>
            <p class="text-[10.5px] text-gray-400">
              Closing ends the thread for the customer too. The transcript stays as the record.
            </p>
          </template>

          <div v-else class="rounded-xl border border-gray-100 bg-gray-50 px-3 py-3 text-center">
            <p class="text-[11.5px] font-bold text-gray-700">This conversation is closed</p>
            <p class="mt-0.5 text-[10.5px] text-gray-500">
              The customer can start a new question if they still need help.
            </p>
          </div>
        </div>
      </div>
        </div>
      </div>
    </div>
    <!-- Add or edit a consultation -->
    <Teleport to="body">
      <div v-if="consultModalOpen" class="fixed inset-0 z-[240] flex items-end justify-center sm:items-center">
        <div class="absolute inset-0 bg-gray-900/50" @click="consultModalOpen = false" />
        <div class="relative w-full max-w-md rounded-t-3xl bg-white p-4 sm:rounded-3xl">
          <div class="mb-3 flex items-start justify-between">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Pharmacist time</p>
              <h3 class="text-sm font-black text-gray-900">{{ editingConsult ? 'Edit consultation' : 'New consultation' }}</h3>
            </div>
            <button class="rounded-full bg-gray-50 p-2 text-gray-500" aria-label="Close" @click="consultModalOpen = false">
              <X class="h-4 w-4" />
            </button>
          </div>

          <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Title</label>
          <input v-model="consultForm.title" placeholder="e.g. 15-minute medication review"
            class="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500" />

          <div class="mt-3 grid grid-cols-2 gap-2">
            <div>
              <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Minutes</label>
              <input v-model.number="consultForm.durationMinutes" type="number" min="5" max="240"
                class="mt-1 w-full rounded-lg border border-gray-200 px-2.5 py-2.5 text-sm outline-none focus:border-emerald-500" />
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Price (₦)</label>
              <input v-model.number="consultForm.price" type="number" min="0" placeholder="0 = free"
                class="mt-1 w-full rounded-lg border border-gray-200 px-2.5 py-2.5 text-sm outline-none focus:border-emerald-500" />
            </div>
          </div>

          <div class="mt-3">
            <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">How it happens</label>
            <div class="mt-1">
              <UiSelectField
                v-model="consultForm.mode"
                :options="[
                  { label: 'Chat', value: 'chat' },
                  { label: 'Phone call', value: 'call' },
                  { label: 'Video call', value: 'video' },
                  { label: 'In person', value: 'in_person' },
                ]"
                placeholder="Mode"
              />
            </div>
            <p class="mt-1 text-[10px] text-gray-400">
              Chat starts immediately. A call or visit asks the student for a time, and an in-person booking gets a check-in code.
            </p>
          </div>

          <div class="mt-3 flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
            <span class="text-[11.5px] font-bold text-gray-700">Visible to students</span>
            <button type="button" role="switch" :aria-checked="consultForm.isActive"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
              :class="consultForm.isActive ? 'bg-emerald-600' : 'bg-gray-300'"
              @click="consultForm.isActive = !consultForm.isActive">
              <span class="inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform"
                :class="consultForm.isActive ? 'translate-x-[22px]' : 'translate-x-0.5'" />
            </button>
          </div>

          <button class="mt-4 w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white disabled:opacity-50"
            :disabled="savingConsult" @click="saveConsultation">
            {{ savingConsult ? 'Saving…' : editingConsult ? 'Save changes' : 'Add consultation' }}
          </button>
        </div>
      </div>
    </Teleport>

  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';

definePageMeta({ layout: 'vendor' });
import { ChevronDown, ImagePlus, X } from 'lucide-vue-next';
import UiSelectField from '@/components/ui/SelectField.vue';
import { GATEWAY_ENDPOINT_WITH_AUTH as api } from '@/api_factory/axios.config';
import { useCustomToast } from '@/composables/core/useCustomToast';
import { useRealtimeSocket } from '@/composables/core/useRealtimeSocket';
import { useConfirmModal } from '@/composables/core/useConfirmModal';

const { showToast } = useCustomToast();
const threads = ref<any[]>([]);
const loading = ref(true);
const expanded = ref<string | null>(null);
const sending = ref<string | null>(null);
const drafts = reactive<Record<string, string>>({});
const prescriptions = ref<any[]>([]);
const rxNotes = reactive<Record<string, string>>({});
const reviewing = ref<string | null>(null);

const loadPrescriptions = async () => {
  try {
    const res = await api.get('/pharmacy-chat/vendor/prescriptions');
    prescriptions.value = res.data?.orders || [];
  } catch { prescriptions.value = []; }
};

/* ── Consultations ───────────────────────────────────────────────────────── */
const consultations = ref<any[]>([]);
const consultModalOpen = ref(false);
const editingConsult = ref<any>(null);
const savingConsult = ref(false);
const consultForm = reactive({ title: '', durationMinutes: 15, price: 1000, mode: 'chat', isActive: true });

const loadConsultations = async () => {
  try {
    const res = await api.get('/consultations/vendor');
    consultations.value = res?.data || [];
  } catch {
    // an empty list is not worth an error toast
  }
};

const openConsultModal = (existing?: any) => {
  editingConsult.value = existing || null;
  Object.assign(consultForm, {
    title: existing?.title || '',
    durationMinutes: Number(existing?.durationMinutes) || 15,
    price: Number(existing?.price) ?? 1000,
    mode: existing?.mode || 'chat',
    isActive: existing ? existing.isActive !== false : true,
  });
  consultModalOpen.value = true;
};

const saveConsultation = async () => {
  if (!consultForm.title.trim()) {
    showToast({ title: 'Name it', message: 'Give the consultation a title.', toastType: 'error' } as any);
    return;
  }
  savingConsult.value = true;
  try {
    const payload = {
      title: consultForm.title.trim(),
      durationMinutes: Number(consultForm.durationMinutes) || 15,
      price: Number(consultForm.price) || 0,
      mode: consultForm.mode,
      isActive: consultForm.isActive,
    };

    if (editingConsult.value?._id) {
      await api.patch(`/consultations/vendor/${editingConsult.value._id}`, payload);
    } else {
      await api.post('/consultations/vendor', payload);
    }

    consultModalOpen.value = false;
    editingConsult.value = null;
    await loadConsultations();
    showToast({ title: 'Saved', message: 'Your storefront shows it immediately.', toastType: 'success' } as any);
  } catch (e: any) {
    showToast({ title: 'Could not save', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally {
    savingConsult.value = false;
  }
};

const toggleConsultation = async (c: any) => {
  try {
    await api.patch(`/consultations/vendor/${c._id}`, { isActive: !c.isActive });
    c.isActive = !c.isActive;
  } catch {
    showToast({ title: 'Could not update', message: 'Try again', toastType: 'error' } as any);
  }
};

const deleteConsultation = async (c: any) => {
  const confirmed = await confirm({
    title: 'Delete this consultation?',
    message: `${c.title} will be removed from your storefront. Students who already booked keep their session.`,
    confirmText: 'Delete',
    cancelText: 'Keep it',
    variant: 'danger',
  });
  if (!confirmed) return;

  try {
    await api.delete(`/consultations/vendor/${c._id}`);
    consultations.value = consultations.value.filter((x: any) => x._id !== c._id);
    showToast({ title: 'Deleted', message: 'It is no longer offered.', toastType: 'success' } as any);
  } catch {
    showToast({ title: 'Could not delete', message: 'Try again', toastType: 'error' } as any);
  }
};

const uploadingProof = ref<string | null>(null);
const proofByOrder = reactive<Record<string, string>>({});

const uploadProof = async (order: any, event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast({ title: 'Not an image', message: 'Attach a photo of the sealed pack.', toastType: 'error' } as any);
    return;
  }

  uploadingProof.value = order.id;
  try {
    const form = new FormData();
    form.append('file', file);
    const up = await api.post('/uploads/image', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    const url = up?.data?.url || up?.data?.secure_url;
    if (!url) throw new Error('no url');
    await api.post(`/pharmacy-chat/vendor/prescriptions/${order.id}/proof`, { image: url });
    proofByOrder[order.id] = url;
    showToast({ title: 'Photo attached', message: 'The customer has been told.', toastType: 'success' } as any);
  } catch (e: any) {
    showToast({ title: 'Could not attach', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally {
    uploadingProof.value = null;
  }
};

const review = async (order: any, decision: 'approved' | 'rejected') => {
  const note = (rxNotes[order.id] || '').trim();
  if (decision === 'rejected' && !note) {
    showToast({ title: 'Add a reason', message: 'Tell the customer why so they understand.', toastType: 'info' } as any);
    return;
  }
  reviewing.value = order.id;
  try {
    await api.post(`/pharmacy-chat/vendor/prescriptions/${order.id}`, { decision, note });
    showToast({
      title: decision === 'approved' ? 'Released' : 'Rejected',
      message: decision === 'approved' ? 'The rider can collect this now.' : 'The order has been cancelled.',
      toastType: 'success',
    } as any);
    await loadPrescriptions();
  } catch (e: any) {
    showToast({ title: 'Could not update', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally {
    reviewing.value = null;
  }
};

const threadFilter = ref<'all' | 'open' | 'closed'>('all');
const customerSearch = ref('');

const threadTabs = [
  { id: 'all' as const, label: 'All' },
  { id: 'open' as const, label: 'Unanswered' },
  { id: 'closed' as const, label: 'Closed' },
];

const openGroups = reactive<Record<string, boolean>>({});

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'C';

/**
 * Threads grouped by the person who asked.
 *
 * A patient asking about three medicines is three clinical questions and one conversation with a human. Grouping is presentation
 * only — the threads, their subjects and their closed state are untouched.
 */
const threadGroups = computed(() => {
  const groups = new Map<string, any>();

  threads.value.forEach((t: any) => {
    const customerId = t.customer?._id ? String(t.customer._id) : `anon:${t.customer?.phone || t.customer?.firstName || 'unknown'}`;
    const name = `${t.customer?.firstName || 'Customer'} ${t.customer?.lastName || ''}`.trim();

    if (!groups.has(customerId)) {
      groups.set(customerId, {
        key: customerId,
        name,
        initials: initialsOf(name),
        phone: t.customer?.phone || '',
        threads: [],
        openCount: 0,
        lastStamp: 0,
      });
    }

    const group = groups.get(customerId);
    group.threads.push(t);
    if (t.status === 'open') group.openCount += 1;
    group.lastStamp = Math.max(group.lastStamp, new Date(t.lastMessageAt || 0).getTime());
  });

  return [...groups.values()]
    .map((g) => ({
      ...g,
      threads: [...g.threads].sort((a: any, b: any) => new Date(b.lastMessageAt || 0).getTime() - new Date(a.lastMessageAt || 0).getTime()),
      lastActivity: g.lastStamp ? timeAgo(new Date(g.lastStamp).toISOString()) : '',
    }))
    .sort((a, b) => b.lastStamp - a.lastStamp);
});

const visibleGroups = computed(() => {
  const term = customerSearch.value.trim().toLowerCase();

  return threadGroups.value
    .map((group: any) => {
      let threads = group.threads;
      if (threadFilter.value === 'open') threads = threads.filter((t: any) => t.status === 'open');
      if (threadFilter.value === 'closed') threads = threads.filter((t: any) => t.status === 'closed');
      return { ...group, threads, openCount: threads.filter((t: any) => t.status === 'open').length };
    })
    .filter((group: any) => group.threads.length > 0)
    .filter((group: any) =>
      !term
        ? true
        : group.name.toLowerCase().includes(term) || String(group.phone || '').includes(term),
    );
});

/** A customer group opens itself when it holds an unanswered question. */
const toggleGroup = (key: string) => {
  openGroups[key] = !openGroups[key];
};

const unanswered = computed(() => threads.value.filter((t) => t.status === 'open').length);

const syncOpenGroups = () => {
  threadGroups.value.forEach((g: any) => {
    if (g.openCount > 0 && openGroups[g.key] === undefined) openGroups[g.key] = true;
  });
};

const load = async () => {
  loading.value = true;
  try {
    const res = await api.get('/pharmacy-chat/vendor');
    threads.value = res.data || [];
    syncOpenGroups();
  } catch {
    showToast({ title: 'Error', message: 'Could not load questions', toastType: 'error' } as any);
  } finally {
    loading.value = false;
  }
};

const toggle = (id: string) => { expanded.value = expanded.value === id ? null : id; };

/* Photos and emojis in the thread: a customer showing a box or a rash is more useful than a description of one. */
const pending = reactive<Record<string, Array<{ url: string; type: 'image'; name?: string }>>>({});
const uploadingFor = ref<string | null>(null);
const emojiFor = ref<string | null>(null);
const EMOJIS = ['🙂', '😷', '🤒', '💊', '🩺', '📷', '👍', '🙏', '✅', '⚠️'];

const pendingFor = (threadId: string) => {
  if (!pending[threadId]) pending[threadId] = [];
  return pending[threadId];
};

const openAttachment = (url: string) => window.open(url, '_blank', 'noopener');

const onAttach = async (t: any, event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast({ title: 'Not an image', message: 'Attach a photo instead.', toastType: 'error' } as any);
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showToast({ title: 'Too large', message: 'Photos need to be under 10MB.', toastType: 'error' } as any);
    return;
  }

  uploadingFor.value = t._id;
  try {
    const form = new FormData();
    form.append('file', file);
    const res = await api.post('/uploads/image', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    const url = res?.data?.url || res?.data?.secure_url;
    if (!url) throw new Error('no url');
    pendingFor(t._id).push({ url, type: 'image', name: file.name });
  } catch {
    showToast({ title: 'Upload failed', message: 'Try again.', toastType: 'error' } as any);
  } finally {
    uploadingFor.value = null;
  }
};

const { confirm } = useConfirmModal();
const closing = ref<string | null>(null);

/**
 * Ends a thread the customer has abandoned.
 *
 * Asked first, because closing is visible to the customer and cannot be undone — the transcript stays, but neither side can add to
 * it. If they still need help they start a new question.
 */
const joinVideo = async (t: any) => {
  try {
    const res = await api.get(`/consultations/${t._id}/join`);
    const url = res?.data?.url;
    if (url) window.open(url, '_blank', 'noopener');
    else showToast({ title: 'Video unavailable', message: 'No room is attached to this session.', toastType: 'error' } as any);
  } catch (e: any) {
    showToast({ title: 'Could not open the room', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  }
};

const formatWhen = (value: any) => {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
};

const startSession = async (t: any) => {
  try {
    await api.post(`/consultations/${t._id}/start`, {});
    await load();
    showToast({ title: 'Session started', message: 'The clock and the record both begin now.', toastType: 'success' } as any);
  } catch (e: any) {
    showToast({ title: 'Could not start', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  }
};

const completeSession = async (t: any) => {
  try {
    await api.post(`/consultations/${t._id}/complete`, {});
    await load();
    showToast({ title: 'Consultation completed', message: 'Recorded as delivered.', toastType: 'success' } as any);
  } catch (e: any) {
    showToast({ title: 'Could not complete', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  }
};

const closeThread = async (t: any) => {
  const ok = await confirm({
    title: 'Close this conversation?',
    message: 'The customer sees it closed in their app. The transcript stays visible, but nobody can reply in it.',
    confirmText: 'Close conversation',
    cancelText: 'Keep it open',
    variant: 'warning',
  });
  if (!ok) return;

  closing.value = t._id;
  try {
    await api.post(`/pharmacy-chat/${t._id}/close`, {});
    await load();
    showToast({ title: 'Conversation closed', message: 'The customer was told.', toastType: 'success' } as any);
  } catch (e: any) {
    showToast({ title: 'Could not close', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally {
    closing.value = null;
  }
};

const send = async (t: any) => {
  const text = (drafts[t._id] || '').trim();
  const attachments = [...pendingFor(t._id)];
  if (!text && attachments.length === 0) return;
  sending.value = t._id;
  try {
    await api.post(`/pharmacy-chat/${t._id}/messages`, { message: text, attachments });
    drafts[t._id] = '';
    pending[t._id] = [];
    emojiFor.value = null;
    await load();
    showToast({ title: 'Sent', message: 'The customer has been notified.', toastType: 'success' } as any);
  } catch (e: any) {
    showToast({ title: 'Could not send', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally {
    sending.value = null;
  }
};

const timeAgo = (stamp?: string) => {
  if (!stamp) return '';
  const mins = Math.floor((Date.now() - new Date(stamp).getTime()) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const h = Math.floor(mins / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
};

/* Live: a question appears the moment it is asked, not on the next refresh tick. */
const { socket, connectSocket } = useRealtimeSocket();

const onRealtimeThread = (payload: any) => {
  load();
  loadPrescriptions();
  showToast({
    title: 'New medication question',
    message: String(payload?.message || '').slice(0, 120),
    toastType: 'info',
  } as any);
};

watch(
  socket,
  (sock) => {
    if (!sock) return;
    sock.off('pharmacy:thread', onRealtimeThread);
    sock.on('pharmacy:thread', onRealtimeThread);
  },
  { immediate: true },
);

let refreshTimer: any = null;

onMounted(() => {
  connectSocket();
  load();
  loadPrescriptions();
  loadConsultations();

  /*
   * A question arrives when it arrives. The page used to change only when somebody pressed Refresh, so a pharmacist could sit
   * on an unanswered medication question without ever knowing it was there. Twenty seconds is frequent enough to feel live and
   * cheap enough to leave open all day.
   */
  refreshTimer = setInterval(() => {
    if (document.visibilityState === 'visible') {
      load();
      loadPrescriptions();
    }
  }, 20000);
});

onBeforeUnmount(() => {
  if (refreshTimer) clearInterval(refreshTimer);
  refreshTimer = null;
  socket.value?.off('pharmacy:thread', onRealtimeThread);
});
</script>
