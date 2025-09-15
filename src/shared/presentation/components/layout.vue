<script setup lang="ts">

import {ref} from "vue";
import {Button as PvButton, Menubar as PvMenubar} from "primevue";
import LanguageSwitcher from "./language-switcher.vue";
import FooterContent from "./footer-content.vue";

const drawerVisible =ref(false);
const toogleDrawer = () => {
    drawerVisible.value = !drawerVisible.value;
}

</script>

<template>
  <div>
    <div>
      <pv-menubar>
        <template #start>
          <pv-button icon="pi pi-bars" label="Catchup" text @click="toogleDrawer"/>
        </template>
        <template #end>
          <language-switcher></language-switcher>
        </template>
      </pv-menubar>
    </div>
  </div>
  <div>
    <!-- TODO: Article List -->
  </div>
  <footer-content></footer-content>
</template>

<style scoped>

</style>