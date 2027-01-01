-- Read-only regression checks for the two selected storage policies.
-- Run through Lovable Cloud's read-query tool; every passed value must be true.
WITH policies AS (
  SELECT policyname, cmd, roles, qual, with_check
  FROM pg_policies
  WHERE schemaname = 'storage' AND tablename = 'objects'
), checks AS (
  SELECT 'read_is_authenticated_and_caller_bound' AS test,
    count(*) = 1 AND bool_and(
      roles = ARRAY['authenticated']::name[]
      AND qual LIKE '%owner_id%auth.uid()%'
      AND qual LIKE '%is_project_member%auth.uid()%'
      AND qual LIKE '%e.pdf_url%'
      AND qual LIKE '%e.invoice_url%'
      AND qual LIKE '%e.invoice_xml_url%'
      AND qual LIKE '%objects.name%'
    ) AS passed
  FROM policies WHERE policyname = 'Project members can view estimation files' AND cmd = 'SELECT'
  UNION ALL
  SELECT 'delete_only_matches_the_upload_owner',
    count(*) = 1 AND bool_and(
      roles = ARRAY['authenticated']::name[]
      AND qual = '((bucket_id = ''estimations''::text) AND (owner_id = ( SELECT (auth.uid())::text AS uid)))'
    )
  FROM policies WHERE policyname = 'Authenticated users can delete estimation files' AND cmd = 'DELETE'
  UNION ALL
  SELECT 'unselected_upload_policy_unchanged',
    count(*) = 1 AND bool_and(
      roles = ARRAY['public']::name[]
      AND with_check = '((bucket_id = ''estimations''::text) AND (auth.uid() IS NOT NULL))'
    )
  FROM policies WHERE policyname = 'Authenticated users can upload estimation files' AND cmd = 'INSERT'
  UNION ALL
  SELECT 'documents_stay_private', count(*) = 1 AND bool_and(NOT public)
  FROM storage.buckets WHERE id = 'estimations'
)
SELECT test, passed FROM checks ORDER BY test;
