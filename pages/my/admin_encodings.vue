<template><div /></template>

<script lang="ts" setup>
definePageMeta({ layout: "panel", middleware: ["auth", "admin"] });
await navigateTo("/my/tasks", { replace: true, redirectCode: 301 });
</script>
