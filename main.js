<div className="flex flex-col gap-2 md:col-span-2">
  <label className="text-xs opacity-70">Food Image</label>

  <div className="flex items-center gap-3">

    {/* MANUAL URL INPUT */}
    <input
      placeholder="Image URL"
      value={item.image || ""}
      onChange={(e) => updateItem(index, "image", e.target.value)}
      className="flex-1 px-3 py-2 rounded border bg-black/10 dark:bg-white/10 focus:outline-none"
    />

    {/* UPLOAD BUTTON */}
    <label className="px-3 py-2 rounded border bg-black/5 dark:bg-white/5 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition">
      Upload
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const url = await uploadImageToFirebase(file, "foodMenu");
          updateItem(index, "image", url);
        }}
      />
    </label>

  </div>
</div>