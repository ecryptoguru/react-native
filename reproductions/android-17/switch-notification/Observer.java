package oss.trace;
import android.accessibilityservice.AccessibilityService;
import android.util.Log;
import android.view.accessibility.AccessibilityEvent;
public final class Observer extends AccessibilityService {
  public void onInterrupt() {}
  public void onAccessibilityEvent(AccessibilityEvent e) {
    Log.i("RN60316Event", AccessibilityEvent.eventTypeToString(e.getEventType()) + " class=" + e.getClassName() + " changeTypes=" + e.getContentChangeTypes() + " checked=" + e.isChecked());
  }
}
