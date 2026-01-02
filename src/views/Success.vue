<template>
  <v-container fluid class="fill-height">
    <v-row align="center" justify="center" class="fill-height">
      <v-col cols="12" sm="10" md="8" lg="5" xl="4">
     

        <BaseCard>
          <div class="text-center">
            <v-icon
              icon="mdi-check-circle"
              color="success"
              size="80"
              class="mb-6"
            />
            <v-card-title class="text-h4 font-weight-bold text-center mb-2 pa-0">
              Account Created!
            </v-card-title>
            <v-card-subtitle class="text-center mb-8 pa-0">
              Your ProjectFlow account has been successfully created.
            </v-card-subtitle>

            <v-btn
              color="primary"
              size="large"
              block
              :to="{ name: 'Login' }"
            >
              Go to Login
            </v-btn>
          </div>
        </BaseCard>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import BaseCard from '@/components/BaseCard.vue'
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
</style>

