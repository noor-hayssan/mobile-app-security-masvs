package com.app.damnvulnerablebank;

import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;

import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.view.View;
import android.widget.TextView;
import android.widget.Toast;

public class Dashboard extends AppCompatActivity {

    @Override
    public void onBackPressed() {
        new AlertDialog.Builder(this)
                .setTitle("Really Exit?")
                .setMessage("Are you sure you want to exit?")
                .setNegativeButton(android.R.string.no, null)
                .setPositiveButton(android.R.string.yes, new DialogInterface.OnClickListener() {

                    public void onClick(DialogInterface arg0, int arg1) {
                        Dashboard.super.onBackPressed();
                        System.exit(0);
                    }
                }).create().show();
    }


    public void logout(View view) {
        final String token = SessionManager.getToken();
        String url = getSharedPreferences("apiurl", MODE_PRIVATE).getString("apiurl", "");
        SessionManager.clear();
        getSharedPreferences("jwt", MODE_PRIVATE).edit().clear().apply();
        android.util.Log.i("DVBankSession", "Logout called | Token present: " + (token != null) + " | HTTPS configured: " + url.startsWith("https://"));
        if (token != null && url.startsWith("https://")) {
            com.android.volley.toolbox.JsonObjectRequest request = new com.android.volley.toolbox.JsonObjectRequest(com.android.volley.Request.Method.POST, url + "/api/user/logout", new org.json.JSONObject(), new com.android.volley.Response.Listener<org.json.JSONObject>() { public void onResponse(org.json.JSONObject response) { try { android.util.Log.i("DVBankSession", "Logout status: " + new org.json.JSONObject(response.getString("enc_data")).getJSONObject("status").getInt("code")); } catch (org.json.JSONException e) { android.util.Log.w("DVBankSession", "Invalid logout response"); } } }, new com.android.volley.Response.ErrorListener() { public void onErrorResponse(com.android.volley.VolleyError error) { android.util.Log.w("DVBankSession", "Logout network failure: " + error.getClass().getSimpleName()); } }) {
                @Override
                public java.util.Map<String, String> getHeaders() {
                    java.util.Map<String, String> headers = new java.util.HashMap<String, String>();
                    headers.put("Authorization", "Bearer " + token);
                    return headers;
                }
            };
            request.setShouldCache(false);
            request.setRetryPolicy(new com.android.volley.DefaultRetryPolicy(5000, 0, 1.0f));
            com.android.volley.toolbox.Volley.newRequestQueue(getApplicationContext()).add(request);
        }
        startActivity(new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK));
        finish();
    }
    public void addBeneficiary(View v){
        startActivity(new Intent(getApplicationContext(), AddBeneficiary.class));
    }
    public void myprofile(View V){
        startActivity(new Intent(getApplicationContext(), Myprofile.class));
    }
    public void viewbalance(View V){
        startActivity(new Intent(getApplicationContext(), ViewBalance.class));
    }
    public void viewTransactions(View V){
        startActivity(new Intent(getApplicationContext(), GetTransactions.class));
    }
    public void viewBeneficiaryAdmin(View V){
        startActivity(new Intent(getApplicationContext(), ViewBeneficiaryAdmin.class));
    }
    public void getPendingBeneficiaries(View V){
        startActivity(new Intent(getApplicationContext(), PendingBeneficiary.class));
    }
    public void viewMyBeneficiaries(View V){
        startActivity(new Intent(getApplicationContext(), ViewBeneficiary.class));
    }
    public void resetPassword(View v){
        startActivity(new Intent(getApplicationContext(), ResetPassword.class));
    }
    public void getCurrencyRates(View v){
        startActivity(new Intent(getApplicationContext(), CurrencyRates.class));
    }


    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE);
        setContentView(R.layout.activity_dashboard);
        getWindow().getDecorView().setFilterTouchesWhenObscured(true);
        TextView t1=findViewById(R.id.dasht);
        if(RootUtil.isDeviceRooted()) {
            Toast.makeText(getApplicationContext(), "Phone is Rooted", Toast.LENGTH_SHORT).show();
            finish();
        }


    }


}