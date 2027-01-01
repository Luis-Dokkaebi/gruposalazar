ALTER POLICY "Project members can view estimation files"
ON storage.objects TO authenticated
USING (
  bucket_id = 'estimations'
  AND (
    owner_id = (select auth.uid()::text)
    OR EXISTS (
      SELECT 1
      FROM public.estimations e
      WHERE public.is_project_member((select auth.uid()), e.project_id)
      AND EXISTS (
        SELECT 1
        FROM (VALUES (e.pdf_url), (e.invoice_url), (e.invoice_xml_url)) AS files(file_url)
        WHERE files.file_url IS NOT NULL
        AND split_part(
          regexp_replace(files.file_url, '^https?://[^/]+/storage/v1/object/(public|sign|authenticated)/estimations/', ''),
          '?', 1
        ) = storage.objects.name
      )
    )
  )
);

ALTER POLICY "Authenticated users can delete estimation files"
ON storage.objects TO authenticated
USING (
  bucket_id = 'estimations'
  AND owner_id = (select auth.uid()::text)
);