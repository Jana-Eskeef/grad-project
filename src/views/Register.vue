<template>
  <v-container fluid class="fill-height pa-4">
    <v-row align="center" justify="center" class="fill-height ma-0">
      <v-col cols="12" sm="10" md="8" lg="6" xl="5" class="d-flex align-center justify-center">
        <div class="register-card-wrapper">
          <BaseCard>
          <v-card-title class="font text-center mb-6 pa-0">
            Create Your Account
          </v-card-title>

          <v-alert
            v-if="error"
            type="error"
            variant="tonal"
            class="mb-4"
            closable
            @click:close="clearError"
          >
            {{ error }}
          </v-alert>

          <StepProgress :step="currentStep" />

          <v-window v-model="currentStep">
            <!-- Step 1: Basic Information -->
            <v-window-item :value="1">
              <v-form ref="form1" @submit.prevent="nextStep">
                <v-text-field
                  v-model="formData.name"
                  label="Full Name"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  :disabled="loading"
                  required
                />

                <v-text-field
                  v-model="formData.email"
                  label="Email"
                  type="email"
                  prepend-inner-icon="mdi-email-outline"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required, rules.email]"
                  :disabled="loading"
                  required
                />

                <v-text-field
                  v-model="formData.password"
                  label="Password"
                  type="password"
                  prepend-inner-icon="mdi-lock-outline"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required, rules.minLength]"
                  :disabled="loading"
                  required
                />

                <!-- <v-text-field
                  v-model="formData.confirmPassword"
                  label="Confirm Password"
                  type="password"
                  prepend-inner-icon="mdi-lock-check-outline"
                  variant="outlined"
                  class="mb-6"
                  :rules="[rules.required, rules.passwordMatch]"
                  :disabled="loading"
                  required
                /> -->

                <v-btn
                  type="submit"
                  color="primary"
                  size="large"
                  block
                  :disabled="!isStep1Valid || loading"
                >
                  Next
                  <v-icon icon="mdi-arrow-right" end />
                </v-btn>
              </v-form>
            </v-window-item>

            <!-- Step 2: Student Information -->
            <v-window-item :value="2">
              <v-form ref="form2" @submit.prevent="nextStep">
                <v-text-field
                  v-model="formData.universityNumber"
                  label="University Number"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  :disabled="loading"
                  required
                />

                <v-select
                  v-model="formData.majorId"
                  label="Major"
                  :items="majorOptions"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  :disabled="loading"
                  required
                />

                <!-- Commented out - not in API -->
                <!-- <v-text-field
                  v-model="formData.department"
                  label="Department"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  required
                /> -->

                <!-- Commented out - not in API -->
                <!-- <v-select
                  v-model="formData.year"
                  label="Year"
                  :items="yearOptions"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  required
                /> -->

                <v-file-input
                  v-model="formData.avatar"
                  label="Avatar (Optional)"
                  prepend-icon="mdi-camera"
                  variant="outlined"
                  class="mb-6"
                  accept="image/*"
                  :disabled="loading"
                  show-size
                />

                <div class="d-flex">
                  <v-btn
                    variant="outlined"
                    color="primary"
                    size="large"
                    class="flex-grow-1 mr-2"
                    @click="previousStep"
                    :disabled="loading"
                  >
                    <v-icon icon="mdi-arrow-left" start />
                    Back
                  </v-btn>
                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    class="flex-grow-1"
                    :disabled="!isStep2Valid || loading"
                  >
                    Next
                    <v-icon icon="mdi-arrow-right" end />
                  </v-btn>
                </div>
              </v-form>
            </v-window-item>

            <!-- Step 3: Skills -->
            <v-window-item :value="3">
              <v-form @submit.prevent="nextStep">
                <v-card-subtitle class="text-body-1 mb-4 pa-0">
                  Enter your skills (comma-separated):
                </v-card-subtitle>

                <v-textarea
                  v-model="formData.skills"
                  label="Skills"
                  variant="outlined"
                  class="mb-6"
                  :rules="[rules.required]"
                  :disabled="loading"
                  placeholder="e.g., SQL, Web Development, Mobile, Data Science"
                  rows="4"
                  required
                />

                <!-- Commented out - API expects skills as text, not array -->
                <!-- <v-row class="mb-6">
                  <v-col
                    v-for="skill in skillOptions"
                    :key="skill"
                    cols="12"
                    sm="6"
                  >
                    <v-checkbox
                      v-model="formData.skills"
                      :label="skill"
                      :value="skill"
                      color="primary"
                      hide-details
                    />
                  </v-col>
                </v-row> -->

                <div class="d-flex">
                  <v-btn
                    variant="outlined"
                    color="primary"
                    size="large"
                    class="flex-grow-1 mr-2"
                    @click="previousStep"
                    :disabled="loading"
                  >
                    <v-icon icon="mdi-arrow-left" start />
                    Back
                  </v-btn>
                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    class="flex-grow-1"
                    :disabled="loading"
                  >
                    Next
                    <v-icon icon="mdi-arrow-right" end />
                  </v-btn>
                </div>
              </v-form>
            </v-window-item>

            <!-- Step 4: Review -->
            <v-window-item :value="4">
              <v-card variant="outlined" class="mb-6">
                <v-card-title class="text-h6 mb-4">Review Your Information</v-card-title>
                <v-card-text>
                  <v-list density="comfortable">
                    <v-list-item>
                      <v-list-item-title>Full Name</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.name }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Email</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.email }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>University Number</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.universityNumber }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Major</v-list-item-title>
                      <v-list-item-subtitle>{{ getMajorName(formData.majorId) }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Skills</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.skills }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item v-if="formData.avatar">
                      <v-list-item-title>Avatar</v-list-item-title>
                      <v-list-item-subtitle>{{ Array.isArray(formData.avatar) ? formData.avatar[0]?.name : formData.avatar?.name || 'Selected' }}</v-list-item-subtitle>
                    </v-list-item>
                    <!-- Commented out - not in API -->
                    <!-- <v-list-item>
                      <v-list-item-title>Department</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.department }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Year</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.year }}</v-list-item-subtitle>
                    </v-list-item> -->
                  </v-list>
                </v-card-text>
              </v-card>

              <div class="d-flex">
                <v-btn
                  variant="outlined"
                  color="primary"
                  size="large"
                  class="flex-grow-1 mr-2"
                  @click="previousStep"
                  :disabled="loading"
                >
                  <v-icon icon="mdi-arrow-left" start />
                  Back
                </v-btn>
                <v-btn
                  color="primary"
                  size="large"
                  class="flex-grow-1"
                  @click="handleSubmit"
                  :loading="loading"
                  :disabled="loading"
                >
                  Create Account
                </v-btn>
              </div>
            </v-window-item>
          </v-window>
          </BaseCard>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import BaseCard from '@/components/BaseCard.vue'
import StepProgress from '@/components/StepProgress.vue'

const router = useRouter()
const store = useStore()

const currentStep = ref(1)
const form1 = ref(null)
const form2 = ref(null)
let errorTimeout = null

const formData = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  universityNumber: '',
  majorId: null,
  skills: '',
  avatar: null
  // Commented out - not in API
  // department: '',
  // year: null,
})

// Major options - you may need to fetch these from API or adjust based on your needs
const majorOptions = [
  { title: 'Software Engineering', value: '1' },
  { title: 'Network Engineering', value: '2' },
]

const loading = computed(() => store.getters['auth/loading'])
const error = computed(() => store.getters['auth/error'])

const rules = {
  required: (value) => !!value || 'This field is required',
  email: (value) => {
    const pattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(value) || 'Invalid email address'
  },
  minLength: (value) =>
    (value && value.length >= 6) || 'Password must be at least 6 characters',
 
}

const isStep1Valid = computed(() => {
  return (
    formData.value.name &&
    formData.value.email &&
    formData.value.password
    // formData.value.confirmPassword &&
    // formData.value.password === formData.value.confirmPassword
  )
})

const isStep2Valid = computed(() => {
  return (
    formData.value.universityNumber &&
    formData.value.majorId
  )
})

const getMajorName = (majorId) => {
  const major = majorOptions.find(m => m.value === majorId)
  return major ? major.title : majorId
}

const clearError = () => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
    errorTimeout = null
  }
  store.dispatch('auth/clearError')
}

watch(error, (newError) => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
  }
  
  if (newError) {
    errorTimeout = setTimeout(() => {
      clearError()
    }, 5000)
  }
})

const nextStep = async () => {
  if (currentStep.value === 1) {
    const { valid } = await form1.value.validate()
    if (valid) {
      currentStep.value++
    }
  } else if (currentStep.value === 2) {
    const { valid } = await form2.value.validate()
    if (valid) {
      currentStep.value++
    }
  } else {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const handleSubmit = async () => {
  // Create FormData for multipart/form-data
  const submitData = new FormData()
  submitData.append('name', formData.value.name)
  submitData.append('email', formData.value.email)
  submitData.append('password', formData.value.password)
  submitData.append('universityNumber', formData.value.universityNumber)
  submitData.append('skills', formData.value.skills)
  submitData.append('majorId', formData.value.majorId)
  
  // Add avatar if provided
  // v-file-input without multiple returns a single File object, not an array
  if (formData.value.avatar) {
    const avatarFile = Array.isArray(formData.value.avatar) 
      ? formData.value.avatar[0] 
      : formData.value.avatar
    submitData.append('avatar', avatarFile)
  }

  const result = await store.dispatch('auth/register', submitData)

  if (result.success) {
    router.push({ 
      path: '/home', 
      query: { message: 'success', type: 'register' } 
    })
  }
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.register-card-wrapper {
  width: 100%;
  max-width: 100%;
  margin: auto;
}

:deep(.v-card) {
  max-width: 100% !important;
  margin: 0 auto;
}

:deep(.v-window) {
  overflow: visible;
}

:deep(.v-window-item) {
  overflow: visible;
}
.font
{
  font-size: 38px;
}
</style>

