<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link rel="icon" type="image/x-icon" href="/storage/assets/images/Logo.png">
    <title>SIMS-PPOB-AGUNG-ALFATAH</title>
    @viteReactRefresh
    @vite(['resources/js/app.jsx'])
  </head>
  <body>
    @inertia
  </body>
</html>
