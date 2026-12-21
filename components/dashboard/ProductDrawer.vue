<template>
  <div>
 <Modal 
 :isOpen="isOpen" 
 :title="product ? 'Edit Item' : 'Create Item'" 
 :description="product ? 'Update item details' : ''"
 size="lg"
 @close="$emit('close')"
 >
 <div class="space-y-4 py-2">

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 1. BASIC INFO -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-3">
   <!-- <AnimatedInput 
    v-model="form.name" 
    label="Item name" 
    description=""
    :placeholder="(requiresPrepTime || usesMenuApi) ? 'Food type name like:Beans' : 'e.g., Ergonomic Wireless Mouse'"
    required 
   /> -->
      <AnimatedInput 
    v-model="form.name" 
    label="Item name" 
    description=""
    required 
   />

   <!-- <AnimatedInput 
    v-model="form.description" 
    type="textarea" 
    label="Description" 
    description=""
    :placeholder="(requiresPrepTime || usesMenuApi) ? 'Ewa agonyi, sells from 200 per portion' : 'e.g., Premium ergonomic mouse with silent clicks'"
   /> -->

      <AnimatedInput 
    v-model="form.description" 
    type="textarea" 
    label="Description" 
    description=""
   />


   <div class="space-y-2">
    <div class="flex items-start justify-between gap-4">
     <div>
      <label class="text-sm font-semibold text-gray-800 block">Category</label>
      <p class="text-[13px] text-gray-500 mt-0.5">{{ (requiresPrepTime || usesMenuApi) ? 'e.g. Main Dishes, Soups, Drinks, Extras' : 'e.g. Electronics, Groceries, Accessories' }}</p>
     </div>
     <button type="button" @click="$emit('createCategory')" class="shrink-0 px-3 py-2 bg-blue-50 text-blue-600 text-sm font-bold rounded-lg hover:bg-blue-100 transition-all flex items-center gap-1.5">
       <Plus class="w-4 h-4" /> Create category
     </button>
    </div>
    <SelectInput 
     v-model="form.category" 
     :options="categories" 
     required 
    />
   </div>
  </section>

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 2. PHOTOS & VIDEOS (Compact Horizontal) -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-3">
   <div>
    <h3 class="text-sm font-semibold text-gray-800">Photos & Videos</h3>
    <p class="text-[13px] text-gray-500 mt-0.5">Upload the picture of the item</p>
   </div>
   <div class="flex flex-wrap gap-2">
    <div 
     v-for="(img, idx) in allImages" :key="idx"
     class="h-20 w-20 rounded-lg bg-gray-50 border border-gray-25 overflow-hidden group relative shrink-0"
    >
     <img :src="img" class="w-full h-full object-cover" />
     <button @click.stop="removeImage(idx)" class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
      <Trash2 class="w-4 h-4 text-white" />
     </button>
    </div>
    <div 
     v-for="(vid, idx) in allVideos" :key="`vid-${idx}`"
     class="h-20 w-20 rounded-lg bg-gray-50 border border-gray-25 overflow-hidden group relative shrink-0"
    >
     <video :src="vid" class="w-full h-full object-cover" muted loop playsinline></video>
     <button @click.stop="removeVideo(idx)" class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
      <Trash2 class="w-4 h-4 text-white" />
     </button>
    </div>
    <button type="button" @click="triggerImageUpload" class="h-20 w-20 rounded-lg bg-gray-50 border border-dashed border-gray-300 flex flex-col items-center justify-center transition-all hover:bg-blue-50 hover:border-blue-300 shrink-0">
     <template v-if="uploadingImage">
      <div class="w-5 h-5 border border-blue-500 border-t-transparent rounded-full animate-spin"></div>
     </template>
     <template v-else>
      <ImageIcon class="w-5 h-5 text-gray-400 mb-1" />
      <span class="text-[9px] font-medium text-gray-400">Photo</span>
     </template>
     <input type="file" ref="imageRef" class="hidden" @change="handleFileUpload" accept="image/*" multiple />
    </button>
    <button v-if="allVideos.length < 3" type="button" @click="triggerVideoUpload" class="h-20 w-20 rounded-lg bg-gray-50 border border-dashed border-gray-300 flex flex-col items-center justify-center transition-all hover:bg-blue-50 hover:border-blue-300 shrink-0">
     <template v-if="uploadingVideo">
      <div class="w-5 h-5 border border-blue-500 border-t-transparent rounded-full animate-spin"></div>
     </template>
     <template v-else>
      <VideoIcon class="w-5 h-5 text-gray-400 mb-1" />
      <span class="text-[9px] font-medium text-gray-400">Video</span>
     </template>
     <input type="file" ref="videoRef" class="hidden" @change="handleVideoUpload" accept="video/mp4,video/quicktime" multiple />
    </button>
   </div>
  </section>

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 3. TRACK STOCK -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-4">
   <div class="flex items-center justify-between">
    <h3 class="text-lg font-bold text-gray-900">Track stock</h3>
    <UiToggleSwitch v-model="form.trackStock" label="Track stock" on-class="bg-green-500" focus-ring="focus:ring-green-500/30" />
   </div>
    <Transition name="slide-fade">
     <div v-if="form.trackStock" class="space-y-4">
      <div>
       <label class="text-sm font-semibold text-gray-800 block mb-1.5">
         In stock ({{ requiresPrepTime || requiresTakeawayPack || usesMenuApi ? 'Portions' : form.allowLooseSale ? 'Packs' : 'Units' }})
       </label>
       <input type="number" v-model.number="form.stockQuantity" placeholder="e.g. 50" class="w-full px-3 py-2 bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#FF5C1A]/20 focus:border-[#FF5C1A] transition-all" />
      </div>
     </div>
    </Transition>
  </section>

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 4. PRICING -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-4">
   <h3 class="text-lg font-bold text-gray-900">Pricing</h3>
   <div class="grid grid-cols-2 gap-4">
    <div>
     <label class="text-sm font-semibold text-gray-800 block mb-1.5">{{ requiresPrepTime || requiresTakeawayPack || usesMenuApi ? 'Price Per Portion (₦)' : 'Price (₦)' }}</label>
     <input type="number" v-model.number="form.pricePerPortion" placeholder="e.g. 2500" class="w-full px-3 py-2 bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#FF5C1A]/20 focus:border-[#FF5C1A] transition-all" required />
    </div>
    <div>
     <label class="text-sm font-semibold text-gray-800 block mb-1.5">{{ requiresPrepTime || requiresTakeawayPack || usesMenuApi ? 'Portion Unit' : 'Unit' }}</label>
     <UiSelectField v-model="form.portionUnit" :options="unitOptions" placeholder="Select unit" />
    </div>
   </div>
   <div class="grid grid-cols-2 gap-4">
    <div>
     <label class="text-sm font-semibold text-gray-800 block mb-1.5">{{ requiresPrepTime || requiresTakeawayPack || usesMenuApi ? 'Max Portions per Order' : 'Max Quantity per Order' }}</label>
     <input type="number" v-model.number="form.maxPortionsPerOrder" placeholder="0 for unlimited" class="w-full px-3 py-2 bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#FF5C1A]/20 focus:border-[#FF5C1A] transition-all" />
    </div>
    <div v-if="requiresPrepTime || usesMenuApi">
     <label class="text-sm font-semibold text-gray-800 block mb-1.5">Prep Time (mins)</label>
     <input type="number" v-model.number="form.prepTimeMinutes" placeholder="e.g. 20" class="w-full px-3 py-2 bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#FF5C1A]/20 focus:border-[#FF5C1A] transition-all" />
    </div>
   </div>
   <div class="pt-2">
    <div class="flex items-center gap-3">
     <label class="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" v-model="form.isPackagingFeeIncluded" class="sr-only peer" />
      <div class="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-green-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
     </label>
     <div>
       <span class="text-sm font-semibold text-gray-700 block">Packaging Fee Included in Price</span>
       <span class="text-[11px] text-gray-500 block">If toggled, users will not pay an extra pack fee for this item</span>
     </div>
    </div>
   </div>
  </section>

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 5. TAKEAWAY PACK SIZES (Auto-mapped to Modifiers) -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-4" v-if="requiresTakeawayPack">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-lg font-bold text-gray-900">Takeaway Pack Sizes</h3>
        <p class="text-sm text-gray-500">Configure required takeaway container fees</p>
      </div>
    </div>
    
    <div class="p-4 bg-gray-50 border border-gray-25 rounded-xl space-y-4">
      <div class="flex items-center gap-3">
        <label class="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" v-model="form.hasPackFee" class="sr-only peer" />
          <div class="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-green-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
        </label>
        <span class="text-sm font-semibold text-gray-700">Requires Takeaway Pack</span>
      </div>

      <div v-if="form.hasPackFee" class="pt-3 border-t border-gray-200 space-y-3">
        <div v-for="(opt, oIdx) in form.packOptions" :key="oIdx" class="flex items-center gap-2">
          <input type="text" v-model="opt.name" placeholder="Pack Name (e.g. Small Pack)" class="flex-1 px-3 py-2 bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white rounded-lg text-base focus:outline-none focus:border-[#FF5C1A]" />
          <input type="number" v-model.number="opt.price" placeholder="Price (+₦)" class="w-24 px-3 py-2 bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white rounded-lg text-base focus:outline-none focus:border-[#FF5C1A]" />
          <button type="button" @click="removePackOption(oIdx)" class="p-2 text-gray-400 hover:text-red-500 rounded-lg"><Trash2 class="w-4 h-4" /></button>
        </div>
        <button type="button" @click="addPackOption" class="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
          <Plus class="w-4 h-4" /> Add Pack Size
        </button>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 5. MODIFIERS (Required Options like Pack Size) -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-lg font-bold text-gray-900">Required Options (Modifiers)</h3>
        <p class="text-sm text-gray-500">{{ requiresPrepTime || requiresTakeawayPack || usesMenuApi ? 'e.g. Pack Size, Spice Level' : 'e.g. Size, Color, Storage Capacity' }}</p>
      </div>
      <button type="button" @click="addModifier" class="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-bold rounded-lg hover:bg-gray-200 transition-all flex items-center gap-1">
        <Plus class="w-3 h-3" /> Add Option
      </button>
    </div>
    
    <div v-for="(mod, mIdx) in form.modifiers" :key="mIdx" class="p-4 bg-gray-50 border border-gray-25 rounded-xl space-y-3">
      <div class="flex items-center gap-2">
        <input type="text" v-model="mod.name" :placeholder="requiresPrepTime || requiresTakeawayPack || usesMenuApi ? 'Option Name (e.g. Pack Size)' : 'Option Name (e.g. Storage Capacity)'" class="flex-1 px-3 py-2 bg-gray-50 border border-transparent hover:border-gray-200 focus:bg-white rounded-lg text-base focus:outline-none focus:border-[#FF5C1A]" />
        <label class="flex items-center gap-1.5 text-sm font-semibold text-gray-700 whitespace-nowrap">
          <input type="checkbox" v-model="mod.isRequired" class="rounded text-gray-900 focus:ring-gray-900" /> Required
        </label>
        <button type="button" @click="removeModifier(mIdx)" class="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 class="w-4 h-4" /></button>
      </div>
      
      <div class="pl-4 border-l-2 border-gray-200 space-y-2">
        <div v-for="(opt, oIdx) in mod.options" :key="oIdx" class="flex items-center gap-2">
          <input type="text" v-model="opt.name" :placeholder="requiresPrepTime || requiresTakeawayPack || usesMenuApi ? 'Choice (e.g. Big Pack)' : 'Choice (e.g. 512GB)'" class="flex-1 px-3 py-1.5 bg-white border border-gray-25 rounded-lg text-base focus:outline-none focus:border-[#FF5C1A]" />
          <input type="number" v-model.number="opt.priceDelta" placeholder="Price (+₦)" class="w-24 px-3 py-1.5 bg-white border border-gray-25 rounded-lg text-base focus:outline-none focus:border-[#FF5C1A]" />
          <button type="button" @click="removeModifierOption(mIdx, oIdx)" class="p-1.5 text-gray-400 hover:text-red-500"><X class="w-3 h-3" /></button>
        </div>
        <button type="button" @click="addModifierOption(mIdx)" class="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-1">
          <Plus class="w-3 h-3" /> Add Choice
        </button>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 6. ADD-ONS (Optional Extras) -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-4" v-if="requiresPrepTime || requiresTakeawayPack || usesMenuApi">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-lg font-bold text-gray-900">Optional Extras (Add-ons)</h3>
        <p class="text-sm text-gray-500">Link reusable add-on groups</p>
      </div>
      <button type="button" @click="$emit('createAddOnGroup')" class="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-bold rounded-lg hover:bg-gray-200 transition-all flex items-center gap-1">
        <Plus class="w-3 h-3" /> Create Group
      </button>
    </div>
    <div class="space-y-3">
      <label v-for="group in addOnGroups" :key="group._id" class="block p-4 bg-white border border-gray-25 rounded-xl cursor-pointer hover:border-gray-300 transition-all">
        <div class="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
          <div class="flex items-center gap-3">
            <input type="checkbox" :value="group._id" v-model="form.addOnGroupIds" class="rounded text-gray-900 focus:ring-gray-900 w-4 h-4" />
            <span class="text-sm font-bold text-gray-900">{{ group.name }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] text-gray-400 uppercase font-bold tracking-wide mr-1">{{ group.selectionType === 'single' ? 'Select 1' : 'Multi Select' }}</span>
            <button type="button" @click.prevent.stop="$emit('editAddOnGroup', group)" class="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
              <Edit2 class="w-3.5 h-3.5" />
            </button>
            <button type="button" @click.prevent.stop="confirmDeleteAddOn(group)" class="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-colors">
              <Trash2 class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        
        <div v-if="group.options && group.options.length" class="space-y-2 pl-7">
          <div v-for="(opt, idx) in group.options" :key="idx" class="flex items-center justify-between gap-3 text-sm">
            <span class="font-medium text-gray-700">{{ opt.name }}</span>
            <div class="flex items-center gap-3 shrink-0">
              <span v-if="(opt.price || opt.priceDelta) > 0" class="text-gray-500 font-bold">+₦{{ (opt.price || opt.priceDelta).toLocaleString() }}</span>
              <span v-else class="text-gray-400 font-medium">Free</span>
              <!-- Lets a vendor say: included with this item, paid if ordered on its own. -->
              <button
                v-if="form.addOnGroupIds.includes(group._id)"
                type="button"
                class="rounded-full border px-2 py-0.5 text-[11px] font-bold transition-colors"
                :class="isFreeAddOn(group._id, opt.name)
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'"
                @click.prevent.stop="toggleFreeAddOn(group._id, opt.name)"
              >
                {{ isFreeAddOn(group._id, opt.name) ? 'Included free' : 'Make free' }}
              </button>
            </div>
          </div>
        </div>
      </label>
      <p v-if="!addOnGroups || addOnGroups.length === 0" class="text-sm text-gray-500">No add-on groups found. Create them in your inventory.</p>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════ -->
  <!-- 8. TOGGLES -->
  <!-- ═══════════════════════════════════════════════ -->
  <section class="space-y-3">
   <div class="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg border border-gray-50">
    <div class="flex items-center gap-3">
     <Star class="w-4 h-4 text-amber-500" />
     <span class="text-sm font-semibold text-gray-700">Feature on menu</span>
    </div>
    <UiToggleSwitch v-model="form.isFeatured" label="Feature on menu" />
   </div>
   <div class="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg border border-gray-50">
    <div class="flex items-center gap-3">
     <CheckCircle class="w-4 h-4 text-emerald-500" />
     <span class="text-sm font-semibold text-gray-700">Available for order</span>
    </div>
    <UiToggleSwitch v-model="form.isAvailable" label="Available for order" on-class="bg-green-500" focus-ring="focus:ring-green-500/30" />
   </div>

   <!-- Pharmacy safety fields. A medicine without these is sold like a sandwich. -->
   <div v-if="isPharmacy" class="mt-4 rounded-lg border border-amber-200 bg-amber-50/60 p-4 space-y-3">
     <div class="flex items-center gap-2">
       <ShieldAlert class="w-4 h-4 text-amber-600" />
       <p class="text-xs font-bold uppercase tracking-wider text-amber-800">Medicine safety</p>
     </div>

     <div class="flex items-start justify-between gap-3">
       <div class="min-w-0">
         <p class="text-sm font-semibold text-gray-800">Requires a prescription</p>
         <p class="text-[11px] text-gray-500">Customers cannot order this without uploading one.</p>
       </div>

       <UiToggleSwitch
         v-model="form.requiresPrescription"
         label="Requires a prescription"
         on-class="bg-amber-500"
         focus-ring="focus:ring-amber-500/30"
       />
     </div>

     <div class="grid grid-cols-2 gap-3">
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Medicine type</label>
         <div class="mt-1">
           <UiSelectField
             v-model="form.prescriptionType"
             :options="[
               { label: 'Over the counter', value: 'otc' },
               { label: 'Prescription only', value: 'pom' },
               { label: 'Controlled drug', value: 'controlled' },
             ]"
             placeholder="Select type"
           />
         </div>
       </div>
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Expiry date</label>
         <div class="mt-1">
           <UiDateField v-model="form.expiryDate" placeholder="Select expiry date" />
         </div>
       </div>
     </div>

     <div class="grid grid-cols-2 gap-3">
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">NAFDAC number</label>
         <input v-model="form.nafdacNumber" type="text" placeholder="04-1234"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500" />
       </div>
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Minimum age</label>
         <input v-model.number="form.minimumAge" type="number" min="0" placeholder="18"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500" />
       </div>
     </div>

     <!-- How it is sold. A pack of 20, or five tablets from it. -->
     <div class="grid grid-cols-2 gap-3">
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Sold as</label>
         <div class="mt-1">
           <UiSelectField
             v-model="form.saleUnit"
             :options="[
               { label: 'Pack', value: 'pack' },
               { label: 'Sachet', value: 'sachet' },
               { label: 'Strip', value: 'strip' },
               { label: 'Bottle', value: 'bottle' },
               { label: 'Vial', value: 'vial' },
               { label: 'Tube', value: 'tube' },
               { label: 'Piece', value: 'piece' },
             ]"
             placeholder="Sold as"
           />
         </div>
       </div>
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Units in one pack</label>
         <input
           v-model.number="form.unitsPerPack"
           type="number"
           min="1"
           placeholder="20"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500"
         />
       </div>
     </div>

     <div class="flex items-center justify-between gap-3 rounded-lg bg-white/70 px-3 py-2">
       <span class="min-w-0">
         <span class="block text-xs font-semibold text-gray-800">Allow loose sale</span>
         <span class="block text-[10.5px] text-gray-500">Sell a few tablets, not only the sealed pack.</span>
       </span>
       <UiToggleSwitch v-model="form.allowLooseSale" label="Allow loose sale" on-class="bg-emerald-600" focus-ring="focus:ring-emerald-500/30" />
     </div>

     <div v-if="form.allowLooseSale" class="grid grid-cols-2 gap-3">
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">
           Minimum loose sale ({{ form.looseUnitLabel || 'units' }})
         </label>
         <input
           v-model.number="form.minLooseQty"
           type="number"
           min="1"
           placeholder="1"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500"
         />
         <p class="mt-1 text-[10px] text-gray-400">A pharmacy may refuse to count out a single tablet.</p>
       </div>
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">
           Units in stock ({{ form.looseUnitLabel || 'units' }})
         </label>
         <input
           v-model.number="form.stockUnits"
           type="number"
           min="0"
           placeholder="e.g. 60"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500"
         />
         <p class="mt-1 text-[10px] text-gray-400">
           Counted in {{ form.looseUnitLabel || 'units' }}, not packs — selling 5 of 20 leaves 15.
         </p>
         <label class="mt-2 block text-[10px] font-bold uppercase tracking-wider text-gray-500">Warn me at</label>
         <input
           v-model.number="form.lowStockThreshold"
           type="number"
           min="0"
           placeholder="0 = off"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500"
         />
         <p class="mt-1 text-[10px] text-gray-400">A daily message when stock drops to this count.</p>
       </div>
     </div>

     <div v-if="form.allowLooseSale" class="grid grid-cols-2 gap-3">
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Loose unit name</label>
         <input
           v-model="form.looseUnitLabel"
           type="text"
           placeholder="tablet"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500"
         />
       </div>
       <div>
         <label class="text-[10px] font-bold uppercase tracking-wider text-gray-500">Price per unit (₦)</label>
         <input
           v-model.number="form.looseUnitPrice"
           type="number"
           min="0"
           :placeholder="suggestedLoosePrice"
           class="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 outline-none focus:border-amber-500"
         />
         <p class="mt-1 text-[10px] text-gray-400">Leave 0 to use {{ suggestedLoosePrice }} (pack ÷ units).</p>
       </div>
     </div>

     <!-- Strengths: one listing, several boxes on the shelf. -->
     <div class="rounded-lg border border-gray-100 bg-white/70 p-3">
       <div class="flex items-center justify-between gap-2">
         <div>
           <p class="text-xs font-semibold text-gray-800">Strengths or sizes</p>
           <p class="text-[10.5px] text-gray-500">
             Same medicine, different mg. Each gets its own price and stock count.
           </p>
         </div>
         <button type="button" class="rounded-md border border-gray-200 px-2 py-1 text-[10.5px] font-bold text-gray-700" @click="addVariant">
           Add
         </button>
       </div>

       <div v-for="(v, idx) in form.variants" :key="idx" class="mt-2 grid grid-cols-[1fr_72px_76px_24px] items-center gap-1.5">
         <input v-model="v.label" placeholder="500mg" class="rounded-md border border-gray-200 px-2 py-1.5 text-[11.5px] outline-none focus:border-amber-500" />
         <input v-model.number="v.price" type="number" min="0" placeholder="₦" class="rounded-md border border-gray-200 px-2 py-1.5 text-[11.5px] outline-none focus:border-amber-500" />
         <input v-model.number="v.stockUnits" type="number" min="0" placeholder="units" class="rounded-md border border-gray-200 px-2 py-1.5 text-[11.5px] outline-none focus:border-amber-500" />
         <button type="button" class="text-[13px] font-bold text-rose-500" @click="form.variants.splice(idx, 1)">×</button>
       </div>

       <p v-if="form.variants.length" class="mt-1.5 text-[10px] text-gray-400">
         With strengths listed, the price and stock above are only used when no strength is chosen.
       </p>
     </div>

     <div class="flex items-center justify-between gap-3 rounded-lg bg-white/70 px-3 py-2">
       <span class="min-w-0">
         <span class="block text-xs font-semibold text-gray-800">Sell discreetly</span>
         <span class="block text-[10.5px] text-gray-500">Item names are hidden from notifications, riders and WhatsApp for this order.</span>
       </span>
       <UiToggleSwitch v-model="form.isSensitive" label="Sell discreetly" on-class="bg-violet-600" focus-ring="focus:ring-violet-500/30" />
     </div>

     <div class="flex items-center justify-between gap-3 rounded-lg bg-white/70 px-3 py-2">
       <span class="min-w-0">
         <span class="block text-xs font-semibold text-gray-800">Needs cold chain</span>
         <span class="block text-[10.5px] text-gray-500">Riders without an insulated bag cannot accept it.</span>
       </span>
       <UiToggleSwitch v-model="form.isColdChain" label="Needs cold chain" on-class="bg-blue-600" focus-ring="focus:ring-blue-500/30" />
     </div>

     <p v-if="form.requiresPrescription || form.prescriptionType !== 'otc'" class="text-[11px] font-medium text-amber-800">
       If you cannot provide these details, do not list the product — an unflagged medicine sells without any safety check.
     </p>
   </div>
  </section>

 </div>

 <template #footer>
  <div class="flex items-center gap-4 w-full">
   <button v-if="product" @click="$emit('delete', product)" type="button" class="flex-none py-3 px-4 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-100 transition-all flex items-center justify-center" title="Delete Product">
    <Trash2 class="w-5 h-5" />
   </button>
   <button @click="$emit('close')" type="button" class="flex-1 py-3 bg-white border border-gray-25 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-all">Cancel</button>
   <button @click="handleSubmit" type="button" :disabled="uploadingImage || uploadingVideo || uploading || isSaving || localSaving" class="flex-[2] py-3 bg-gray-900 text-white rounded-lg font-medium text-sm hover:bg-black transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2">
    <Loader2 v-if="uploadingImage || uploadingVideo || uploading || isSaving || localSaving" class="w-5 h-5 animate-spin" />
    <span v-else>{{ product ? 'Update Product' : 'Save Product' }}</span>
   </button>
  </div>
 </template>
 </Modal>

  <CreatePackModal
    :isOpen="isCreatePackOpen"
    @close="isCreatePackOpen = false"
    @save="handleCreatePack"
  />

  </div>
 </template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted, onBeforeUnmount, computed } from 'vue';
import { useVendorProfile } from '@/composables/modules/vendors';
import { Plus, X, UploadCloud, Info, Trash2, Settings2, Edit2, Star, ImageIcon, Video as VideoIcon, CheckCircle, Loader2, ShieldAlert } from 'lucide-vue-next';
import Modal from '@/components/ui/Modal.vue';
import AnimatedInput from '@/components/ui/AnimatedInput.vue';
import SelectInput from '@/components/ui/SelectInput.vue';
import UiSelectField from '@/components/ui/SelectField.vue';
import UiDateField from '@/components/ui/DateField.vue';
import UiToggleSwitch from '@/components/ui/ToggleSwitch.vue';
import { vendors_api } from '@/api_factory/modules/vendors';
import { useCustomToast } from '@/composables/core/useCustomToast';
import { useConfirmModal } from '@/composables/core/useConfirmModal';

const props = defineProps<{
 isOpen: boolean;
 product?: any;
 categories: any[];
 addOnGroups?: any[];
 requiresPrepTime?: boolean;
 requiresTakeawayPack?: boolean;
 isSaving?: boolean;
 usesMenuApi?: boolean;
}>();

const emit = defineEmits(['close', 'save', 'delete', 'createCategory', 'createAddOnGroup', 'editAddOnGroup', 'deleteAddOnGroup']);
const { showToast } = useCustomToast();
const { confirm } = useConfirmModal();

const isCreatePackOpen = ref(false);
const handleCreatePack = (pack: any) => {
  if (!form.packOptions) {
    form.packOptions = [];
  }
  form.packOptions.push(pack);
  isCreatePackOpen.value = false;
};
const uploading = ref(false);
const uploadingImage = ref(false);
const uploadingVideo = ref(false);
const tagsOpen = ref(false);
const imageRef = ref<HTMLInputElement | null>(null);
const videoRef = ref<HTMLInputElement | null>(null);

// Tags dropdowns
const tagsDropdownRef = ref<HTMLElement | null>(null);

const availableTags = ['African', 'Breakfast', 'Snacks', 'Meat', 'Lunch', 'Fries', 'Vegetables', 'Rice', 'Soup', 'Pasta', 'Drinks', 'Desserts', 'Grills', 'Seafood', 'Vegan', 'Spicy'];

const isFreeAddOn = (groupId: string, optionName: string) =>
  form.freeAddOns.some((f) => f.groupId === groupId && f.optionName === optionName);

const toggleFreeAddOn = (groupId: string, optionName: string) => {
  const at = form.freeAddOns.findIndex((f) => f.groupId === groupId && f.optionName === optionName);
  if (at === -1) {
    form.freeAddOns.push({ groupId, optionName, maxFree: 1 });
  } else {
    form.freeAddOns.splice(at, 1);
  }
};

const { profile } = useVendorProfile();
const unitOptions = computed(() => {
  const food = props.requiresPrepTime || props.requiresTakeawayPack || props.usesMenuApi
  const base = [
    { label: 'Piece', value: 'piece' },
    { label: 'Pack', value: 'pack' },
    { label: 'Bottle', value: 'bottle' },
    { label: 'Jar', value: 'jar' },
    { label: 'Pouch', value: 'pouch' },
  ]
  return food
    ? [
        { label: 'Plate', value: 'plate' },
        { label: 'Wrap', value: 'wrap' },
        { label: 'Portion', value: 'portion' },
        ...base,
      ]
    : [...base, { label: 'Item', value: 'item' }, { label: 'Pair', value: 'pair' }, { label: 'Kg', value: 'kg' }]
})

const isPharmacy = computed(() => {
  const vt = String(profile.value?.vendorType || '').toLowerCase();
  return vt === 'pharmacy' || String(profile.value?.category || '').toLowerCase() === 'pharmacy';
});

const form = reactive({
 name: '',
 description: '',
 pricePerPortion: 0,
 portionUnit: 'plate',
 category: '',
 prepTimeMinutes: 15,
 trackStock: false,
 stockQuantity: null as number | null,
 maxPortionsPerOrder: 0,
 hasPackFee: false,
 packOptions: [{ name: 'Standard Pack', price: 150 }],
 variations: [] as any[],
 variants: [] as Array<{ label: string; price: number; stockUnits: number | null }>,
 modifiers: [] as any[],
 addOnGroupIds: [] as string[],
 freeAddOns: [] as { groupId: string; optionName: string; maxFree: number }[],
 tags: [] as string[],
 // Pharmacy fields. Only shown for a pharmacy store, but always posted so a product moved
 // between stores keeps its safety flags.
 requiresPrescription: false,
 prescriptionType: 'otc' as 'otc' | 'pom' | 'controlled',
 expiryDate: '' as string,
 nafdacNumber: '',
 isColdChain: false,
  isSensitive: false,
 saleUnit: 'pack',
 unitsPerPack: 1,
 allowLooseSale: false,
 looseUnitPrice: 0,
 looseUnitLabel: '',
 minLooseQty: 1,
 lowStockThreshold: 0,
 stockUnits: null as number | null,
 minimumAge: null as number | null,
 isAvailable: true,
 isFeatured: false,
 image: '',
 images: [] as string[],
 videos: [] as string[],
 isPackagingFeeIncluded: false
});

const suggestedLoosePrice = computed(() => {
  const units = Math.max(1, Number(form.unitsPerPack) || 1);
  return Math.max(1, Math.round((Number(form.pricePerPortion) || 0) / units));
});

const addVariant = () => {
  form.variants.push({ label: '', price: Number(form.pricePerPortion) || 0, stockUnits: null });
};

const addPackOption = () => form.packOptions.push({ name: '', price: 0 });
const removePackOption = (idx: number) => form.packOptions.splice(idx, 1);

const addModifier = () => {
 form.modifiers.push({ name: '', isRequired: true, options: [{ name: '', priceDelta: 0 }] });
};
const removeModifier = (idx: number) => {
 form.modifiers.splice(idx, 1);
};
const addModifierOption = (mIdx: number) => {
 form.modifiers[mIdx].options.push({ name: '', priceDelta: 0 });
};
const removeModifierOption = (mIdx: number, oIdx: number) => {
 form.modifiers[mIdx].options.splice(oIdx, 1);
};

const allImages = ref<string[]>([]);
const allVideos = ref<string[]>([]);

const defaultForm = () => ({
  name: '', description: '', pricePerPortion: 0, 
  portionUnit: (!props.requiresPrepTime && !props.requiresTakeawayPack && !props.usesMenuApi) ? 'item' : 'plate', 
  category: '',
  prepTimeMinutes: 15, trackStock: false, stockQuantity: null, maxPortionsPerOrder: 0,
  hasPackFee: false, packOptions: [{ name: 'Standard Pack', price: 150 }],
  isAvailable: true, isFeatured: false,
  image: '', images: [], videos: [], modifiers: [], addOnGroupIds: [], freeAddOns: [],
  tags: [], isPackagingFeeIncluded: false,
  // Reset every safety field too. Leaving these out let a previous pharmacy edit
  // leak its prescription/cold-chain/variant flags into the next product.
  variations: [], variants: [],
  requiresPrescription: false, prescriptionType: 'otc', expiryDate: '', nafdacNumber: '',
  isColdChain: false, isSensitive: false, saleUnit: 'pack', unitsPerPack: 1,
  allowLooseSale: false, looseUnitPrice: 0, looseUnitLabel: '', minLooseQty: 1,
  lowStockThreshold: 0, stockUnits: null, minimumAge: null,
 });

watch(() => props.isOpen, (isOpen) => {
 if (isOpen) {
   if (props.product) {
    const p = JSON.parse(JSON.stringify(props.product));
    
    // Extract pack configuration from modifiers
    let hasPackFee = false;
    let packOptions = [{ name: 'Standard Pack', price: 150 }];
    const packModIdx = p.modifiers?.findIndex((m: any) => m.name.toLowerCase().includes('pack'));
    
    if (packModIdx !== -1 && packModIdx !== undefined) {
      hasPackFee = true;
      packOptions = p.modifiers[packModIdx].options.map((o: any) => ({ name: o.name, price: o.priceDelta || 0 }));
      // Remove pack from regular modifiers to avoid duplicate UI
      p.modifiers.splice(packModIdx, 1);
    }
    
    // Normalize category mapping for editing
    if (p.categoryId && typeof p.categoryId === 'object') {
      p.category = p.categoryId.name;
    } else if (p.category && typeof p.category === 'object') {
      p.category = p.category.name;
    }
    
    Object.assign(form, { ...defaultForm(), ...p, hasPackFee, packOptions });
    // Normalise saved waivers back to plain ids for the toggle comparison.
    form.freeAddOns = (p.freeAddOns || []).map((f: any) => ({
      groupId: typeof f.groupId === 'object' ? f.groupId._id : f.groupId,
      optionName: f.optionName,
      maxFree: f.maxFree || 1,
    }));
    allImages.value = p.images?.length ? [...p.images] : (p.image ? [p.image] : []);
    allVideos.value = p.videos?.length ? [...p.videos] : [];
   } else {
    Object.assign(form, defaultForm());
    allImages.value = [];
    allVideos.value = [];
   }
 }
});



// ── Tags ──
const toggleTag = (tag: string) => {
 const idx = form.tags.indexOf(tag);
 if (idx >= 0) form.tags.splice(idx, 1);
 else form.tags.push(tag);
};

// ── Click outside to close dropdowns ──
const handleClickOutside = (e: MouseEvent) => {
 if (tagsDropdownRef.value && !tagsDropdownRef.value.contains(e.target as Node)) tagsOpen.value = false;
};
onMounted(() => document.addEventListener('click', handleClickOutside));
onBeforeUnmount(() => document.removeEventListener('click', handleClickOutside));

// ── Image upload ──
const triggerImageUpload = () => imageRef.value?.click();
const handleFileUpload = async (e: Event) => {
 const files = (e.target as HTMLInputElement).files;
 if (!files) return;
 for (const file of Array.from(files)) {
  uploadingImage.value = true;
  try {
   const res = await vendors_api.uploadImage(file);
   const url = res.data.url || res.data.secure_url;
   if (url) allImages.value.push(url);
  } finally {
   uploadingImage.value = false;
  }
 }
};
const removeImage = (idx: number) => allImages.value.splice(idx, 1);

// ── Video upload ──
const triggerVideoUpload = () => videoRef.value?.click();
const handleVideoUpload = async (e: Event) => {
 const files = (e.target as HTMLInputElement).files;
 if (!files) return;
 for (const file of Array.from(files)) {
  if (allVideos.value.length >= 3) {
   showToast({ title: 'Limit Reached', message: 'You can only upload up to 3 videos per product.', toastType: 'error' });
   break;
  }
  if (file.size > 10 * 1024 * 1024) {
   showToast({ title: 'File Too Large', message: 'Each video must be 10MB or smaller.', toastType: 'error' });
   continue;
  }
  uploadingVideo.value = true;
  try {
   const res = await vendors_api.uploadVideo(file);
   const url = res.data.url || res.data.secure_url;
   if (url) allVideos.value.push(url);
  } catch (e: any) {
   showToast({ title: 'Upload Failed', message: e?.response?.data?.message || 'Could not upload video.', toastType: 'error' });
  } finally {
   uploadingVideo.value = false;
  }
 }
};
const removeVideo = (idx: number) => allVideos.value.splice(idx, 1);

const confirmDeleteAddOn = async (group: any) => {
  const isConfirmed = await confirm({ title: 'Delete Add-on Group', message: `Are you sure you want to delete the add-on group "${group.name}"? This will remove it from all items.`, variant: 'danger', confirmText: 'Delete' });
  if (isConfirmed) {
    emit('deleteAddOnGroup', group._id);
  }
};

// ── Submit ──
 const localSaving = ref(false);
 const handleSubmit = async () => {
  if (localSaving.value || props.isSaving) return;

  /* Catch the common save failures locally instead of making the server reject them. */
  const itemName = String(form.name || '').trim();
  if (!itemName) {
    showToast({ title: 'Item name needed', message: 'Give this item a name before saving it.', toastType: 'error' });
    return;
  }
  form.name = itemName;
  if (!String(form.category || '').trim()) {
    showToast({ title: 'Choose a category', message: 'Pick a category so customers can find this item.', toastType: 'error' });
    return;
  }
  const price = Number(form.pricePerPortion);
  if (!Number.isFinite(price) || price < 0) {
    showToast({ title: 'Price needed', message: 'Enter a valid selling price for this item.', toastType: 'error' });
    return;
  }
  const selectedCategory = (props.categories || []).find((cat: any) =>
    String(cat._id) === String(form.category) || String(cat.name) === String(form.category)
  );
  if (props.usesMenuApi && !selectedCategory) {
    showToast({ title: 'Choose a valid category', message: 'Select a category from your menu list before saving.', toastType: 'error' });
    return;
  }

  /*
   * A medicine without an expiry date cannot be protected by the expiry rules: the checkout check looks for a date, and
   * nothing found means nothing refused. A prescription-only item without a NAFDAC number is equally untraceable.
   */
  if (isPharmacy.value) {
    if (!form.expiryDate) {
      showToast({ title: 'Expiry date needed', message: 'Every medicine needs an expiry date before it can be listed.', toastType: 'error' });
      return;
    }
    if (new Date(form.expiryDate) < new Date()) {
      showToast({ title: 'Already expired', message: 'That expiry date has passed. Check the pack before listing it.', toastType: 'error' });
      return;
    }
    if (form.prescriptionType !== 'otc' && !String(form.nafdacNumber || '').trim()) {
      showToast({ title: 'NAFDAC number needed', message: 'Prescription and controlled medicines need their NAFDAC number on file.', toastType: 'error' });
      return;
    }
  }

  localSaving.value = true;
  setTimeout(() => { localSaving.value = false; }, 2000);
  form.image = allImages.value[0] || '';
  form.images = [...allImages.value];
  form.videos = [...allVideos.value];
  
  const payload = JSON.parse(JSON.stringify(form));
  
  // Re-inject Pack Config into modifiers
  if (payload.hasPackFee && payload.packOptions?.length > 0) {
    payload.modifiers.unshift({
      name: 'Pack Size',
      isRequired: true,
      options: payload.packOptions.map((p: any) => ({ name: p.name, priceDelta: p.price }))
    });
  }
  
  delete payload.hasPackFee;
  delete payload.packOptions;
  
  if (!props.usesMenuApi) {
    // For non-food vendors (products API)
    if (payload.pricePerPortion !== undefined) {
      payload.price = payload.pricePerPortion;
    }
    if (payload.portionUnit !== undefined) {
      payload.unit = payload.portionUnit;
    }
    if (payload.maxPortionsPerOrder) {
      payload.maxOrderQty = payload.maxPortionsPerOrder;
    }
    // Clean up menu-item specific fields
    delete payload.pricePerPortion;
    delete payload.portionUnit;
    delete payload.maxPortionsPerOrder;
    delete payload.prepTimeMinutes;
    delete payload.modifiers;
    delete payload.addOnGroupIds;
  } else {
    // For food vendors (menu-items API)
    // Strip product-specific fields to avoid 400 Bad Request from strict DTO validation
    delete payload.variations;
    delete payload.isFeatured;
    delete payload.price;
    delete payload.unit;
    delete payload.maxOrderQty;
  }
  
  // Variants are a pharmacy concept; drop empty rows so a blank editor does not save rubbish.
  if (Array.isArray(payload.variants)) {
    payload.variants = payload.variants
      .filter((v: any) => String(v.label || '').trim())
      .map((v: any) => ({
        label: String(v.label).trim(),
        price: Number(v.price) || 0,
        stockUnits: v.stockUnits === null || v.stockUnits === '' ? null : Number(v.stockUnits),
        isActive: true,
      }));
  }

  // Extract raw IDs from populated objects
  if (payload.categoryId && typeof payload.categoryId === 'object') {
    payload.categoryId = payload.categoryId._id;
  }
  
  // For Menu API, map the selected category back to its ObjectId.
  if (props.usesMenuApi && selectedCategory) {
    payload.categoryId = (selectedCategory as any)._id;
  }

  if (payload.addOnGroupIds) {
    payload.addOnGroupIds = payload.addOnGroupIds.map((g: any) => typeof g === 'object' ? g._id : g);
  }
  // Only keep waivers for groups that are still attached to this item, so removing a
  // group cannot leave a stale rule that silently frees something.
  if (payload.freeAddOns) {
    payload.freeAddOns = payload.freeAddOns.filter((f: any) =>
      (payload.addOnGroupIds || []).includes(typeof f.groupId === 'object' ? f.groupId._id : f.groupId),
    );
  }
  // The product API has no such field; only the menu-item API accepts it.
  if (!props.usesMenuApi) delete payload.freeAddOns;
  // Strip read-only fields
  delete payload._id;
  delete payload.__v;
  delete payload.vendorId;
  delete payload.createdAt;
  delete payload.updatedAt;

  /*
   * The menu-items endpoint validates against a strict DTO. This drawer is
   * shared with the general product catalogue, so product/pharmacy fields
   * must never leak into a food menu request. Whitelist the final payload
   * rather than maintaining a growing blacklist.
   */
  if (props.usesMenuApi) {
    const allowedMenuFields = [
      'name', 'description', 'category', 'categoryId', 'pricePerPortion', 'portionUnit',
      'image', 'images', 'videos', 'tags', 'prepTimeMinutes', 'modifiers',
      'addOnGroupIds', 'freeAddOns', 'isAvailable', 'maxPortionsPerOrder',
      'trackStock', 'stockQuantity', 'isPackagingFeeIncluded', 'isPrepaidByPlatform',
    ];
    const menuPayload: any = {};
    for (const field of allowedMenuFields) {
      if (payload[field] !== undefined) menuPayload[field] = payload[field];
    }
    if (Array.isArray(menuPayload.modifiers)) {
      menuPayload.modifiers = menuPayload.modifiers
        .map((group: any) => ({
          name: String(group?.name || '').trim(),
          isRequired: Boolean(group?.isRequired),
          options: (Array.isArray(group?.options) ? group.options : [])
            .map((option: any) => ({
              name: String(option?.name || '').trim(),
              priceDelta: Math.max(0, Number(option?.priceDelta ?? option?.price ?? 0) || 0),
            }))
            .filter((option: any) => option.name),
        }))
        .filter((group: any) => group.name);
    }
    if (Array.isArray(menuPayload.freeAddOns)) {
      menuPayload.freeAddOns = menuPayload.freeAddOns.map((waiver: any) => ({
        groupId: typeof waiver?.groupId === 'object' ? waiver.groupId._id : waiver?.groupId,
        optionName: String(waiver?.optionName || ''),
        maxFree: Math.max(1, Number(waiver?.maxFree) || 1),
      }));
    }
    Object.keys(payload).forEach((key) => delete payload[key]);
    Object.assign(payload, menuPayload);
  }
  
  emit('save', payload);
 };
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
 transition: all 0.2s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
 opacity: 0;
 transform: translateY(-4px);
}
</style>
