<template>
  <v-card
    class="stats-card"
    elevation="0"
    rounded="lg"
  >
    <v-card-text class="pa-6">
      <div class="d-flex align-center justify-space-between mb-4">
        <div>
          <div class="text-caption text-medium-emphasis mb-1">
            {{ title }}
          </div>
          <div class="text-h4 font-weight-bold">
            {{ value }}
          </div>
        </div>
        <v-avatar
          :color="iconColor"
          size="56"
          class="elevation-0"
        >
          <v-icon :icon="icon" size="28" color="white" />
        </v-avatar>
      </div>
      <div v-if="subtitle" class="text-caption text-medium-emphasis">
        {{ subtitle }}
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  iconColor: {
    type: String,
    default: 'primary'
  },
  subtitle: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.stats-card {
  border: 1px solid rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.stats-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
</style>

