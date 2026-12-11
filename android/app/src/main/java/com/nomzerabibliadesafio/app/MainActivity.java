package com.nomzerabibliadesafio.app;

import android.app.ActivityManager;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.os.Build;
import android.os.Bundle;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applyTaskDescriptionIcon();
    }

    @Override
    public void onResume() {
        super.onResume();
        applyTaskDescriptionIcon();
    }

    @SuppressWarnings("deprecation")
    private void applyTaskDescriptionIcon() {
        try {
            String label = getString(R.string.app_name);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                setTaskDescription(
                    new ActivityManager.TaskDescription.Builder()
                        .setLabel(label)
                        .setIcon(R.mipmap.ic_launcher)
                        .build()
                );
                return;
            }

            Drawable drawable = ContextCompat.getDrawable(this, R.mipmap.ic_launcher);
            if (drawable != null) {
                int size = 192;
                Bitmap bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
                Canvas canvas = new Canvas(bitmap);
                drawable.setBounds(0, 0, size, size);
                drawable.draw(canvas);
                setTaskDescription(new ActivityManager.TaskDescription(label, bitmap));
            }
        } catch (Exception ignored) {
        }
    }
}
