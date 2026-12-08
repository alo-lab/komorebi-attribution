// Pixel endpoint — disabled. The AutoCamp project was cancelled; nothing is stored
// or relayed anymore. The previous implementation is in git history (commit e6afff4).

function gone() {
  return Response.json({ success: false, error: "Gone" }, { status: 410 });
}

export const GET = gone;
export const POST = gone;
export const OPTIONS = gone;
