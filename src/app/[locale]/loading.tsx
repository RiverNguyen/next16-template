export default function LocaleLoading() {
  return (
    <main className='mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col gap-6 px-6 py-16'>
      <div className='h-3 w-24 animate-pulse rounded bg-muted' />
      <div className='h-10 w-3/4 max-w-md animate-pulse rounded bg-muted' />
      <div className='h-4 w-full max-w-xl animate-pulse rounded bg-muted' />
      <div className='mt-4 space-y-3'>
        <div className='h-24 w-full animate-pulse rounded-lg bg-muted' />
        <div className='h-24 w-full animate-pulse rounded-lg bg-muted' />
        <div className='h-24 w-full animate-pulse rounded-lg bg-muted' />
      </div>
    </main>
  )
}
