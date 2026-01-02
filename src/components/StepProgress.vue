<template>
  <div class="step-progress mb-8">
    <div class="d-flex justify-space-between position-relative">
      <div
        v-for="(stepTitle, index) in steps"
        :key="index"
        class="step-item d-flex align-center flex-column"
      >
        <v-avatar
          :color="step >= index + 1 ? 'primary' : 'grey-lighten-2'"
          size="40"
          class="mb-2"
        >
          <v-icon
            v-if="step > index + 1"
            icon="mdi-check"
            color="white"
          />
          <span v-else class="text-white">{{ index + 1 }}</span>
        </v-avatar>
        <span
          class="text-caption text-center"
          :class="step >= index + 1 ? 'text-primary' : 'text-grey'"
        >
          {{ stepTitle }}
        </span>
      </div>
      <div class="step-line position-absolute">
        <v-progress-linear
          :model-value="((step - 1) / (steps.length - 1)) * 100"
          color="primary"
          height="2"
          class="step-progress-bar"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  step: {
    type: Number,
    required: true,
    default: 1
  }
})

const steps = ['Basic Information', 'Student Information', 'Skills', 'Review']
</script>

<style scoped>
.step-progress {
  position: relative;
  padding: 0 20px;
}

.step-item {
  flex: 1;
  z-index: 1;
  position: relative;
}

.step-line {
  top: 20px;
  left: 10%;
  right: 10%;
  z-index: 0;
}

.step-progress-bar {
  border-radius: 2px;
}
</style>
