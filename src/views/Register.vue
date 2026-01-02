<template>
  <v-container fluid class="fill-height pa-4">
    <v-row align="center" justify="center" class="fill-height ma-0">
      <v-col cols="12" sm="10" md="8" lg="6" xl="5" class="d-flex align-center justify-center">
        <div class="register-card-wrapper">
          <BaseCard>
          <v-card-title class="font text-center mb-6 pa-0">
            Create Your Account
          </v-card-title>

          <StepProgress :step="currentStep" />

          <v-window v-model="currentStep">
            <!-- Step 1: Basic Information -->
            <v-window-item :value="1">
              <v-form ref="form1" @submit.prevent="nextStep">
                <v-text-field
                  v-model="formData.fullName"
                  label="Full Name"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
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
                  required
                />

                <v-text-field
                  v-model="formData.confirmPassword"
                  label="Confirm Password"
                  type="password"
                  prepend-inner-icon="mdi-lock-check-outline"
                  variant="outlined"
                  class="mb-6"
                  :rules="[rules.required, rules.passwordMatch]"
                  required
                />

                <v-btn
                  type="submit"
                  color="primary"
                  size="large"
                  block
                  :disabled="!isStep1Valid"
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
                  v-model="formData.university"
                  label="University"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  required
                />

                <v-text-field
                  v-model="formData.department"
                  label="Department"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  required
                />

                <v-select
                  v-model="formData.year"
                  label="Year"
                  :items="yearOptions"
                  variant="outlined"
                  class="mb-4"
                  :rules="[rules.required]"
                  required
                />

                <v-select
                  v-model="formData.speciality"
                  label="Speciality"
                  :items="specialityOptions"
                  variant="outlined"
                  class="mb-6"
                  :rules="[rules.required]"
                  required
                />

                <div class="d-flex">
                  <v-btn
                    variant="outlined"
                    color="primary"
                    size="large"
                    class="flex-grow-1 mr-2"
                    @click="previousStep"
                  >
                    <v-icon icon="mdi-arrow-left" start />
                    Back
                  </v-btn>
                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    class="flex-grow-1"
                    :disabled="!isStep2Valid"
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
                  Select your skills:
                </v-card-subtitle>

                <v-row class="mb-6">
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
                </v-row>

                <div class="d-flex">
                  <v-btn
                    variant="outlined"
                    color="primary"
                    size="large"
                    class="flex-grow-1 mr-2"
                    @click="previousStep"
                  >
                    <v-icon icon="mdi-arrow-left" start />
                    Back
                  </v-btn>
                  <v-btn
                    type="submit"
                    color="primary"
                    size="large"
                    class="flex-grow-1"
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
                      <v-list-item-subtitle>{{ formData.fullName }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Email</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.email }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>University</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.university }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Department</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.department }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Year</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.year }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Speciality</v-list-item-title>
                      <v-list-item-subtitle>{{ formData.speciality }}</v-list-item-subtitle>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Skills</v-list-item-title>
                      <v-list-item-subtitle>
                        <v-chip
                          v-for="skill in formData.skills"
                          :key="skill"
                          size="small"
                          class="ma-1"
                        >
                          {{ skill }}
                        </v-chip>
                      </v-list-item-subtitle>
                    </v-list-item>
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
                >
                  <v-icon icon="mdi-arrow-left" start />
                  Back
                </v-btn>
                <v-btn
                  color="primary"
                  size="large"
                  class="flex-grow-1"
                  @click="handleSubmit"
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import BaseCard from '@/components/BaseCard.vue'
import StepProgress from '@/components/StepProgress.vue'

const router = useRouter()

const currentStep = ref(1)
const form1 = ref(null)
const form2 = ref(null)

const formData = ref({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  university: '',
  department: '',
  year: null,
  speciality: null,
  skills: []
})

const yearOptions = [1, 2, 3, 4, 5]
const specialityOptions = [
  'Frontend',
  'Backend',
  'AI',
  'Mobile',
  'Data Science',
  'Cybersecurity'
]
const skillOptions = [
  'SQL',
  'Web Development',
  'Mobile',
  'Data Science',
  'Cybersecurity',
  'UI/UX Design',
  'Machine Learning'
]

const rules = {
  required: (value) => !!value || 'This field is required',
  email: (value) => {
    const pattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(value) || 'Invalid email address'
  },
  minLength: (value) =>
    (value && value.length >= 6) || 'Password must be at least 6 characters',
  passwordMatch: (value) =>
    value === formData.value.password || 'Passwords do not match'
}

const isStep1Valid = computed(() => {
  return (
    formData.value.fullName &&
    formData.value.email &&
    formData.value.password &&
    formData.value.confirmPassword &&
    formData.value.password === formData.value.confirmPassword
  )
})

const isStep2Valid = computed(() => {
  return (
    formData.value.university &&
    formData.value.department &&
    formData.value.year &&
    formData.value.speciality
  )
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

const handleSubmit = () => {
  // Handle account creation logic here
  console.log('Account creation:', formData.value)
  router.push('/success')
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

