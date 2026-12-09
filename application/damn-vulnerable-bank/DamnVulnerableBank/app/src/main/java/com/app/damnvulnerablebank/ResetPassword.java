package com.app.damnvulnerablebank;

import androidx.appcompat.app.AppCompatActivity;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.view.View;
import android.widget.EditText;
import android.widget.Toast;

import com.android.volley.AuthFailureError;
import com.android.volley.Request;
import com.android.volley.RequestQueue;
import com.android.volley.Response;
import com.android.volley.VolleyError;
import com.android.volley.toolbox.JsonObjectRequest;
import com.android.volley.toolbox.Volley;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

public class ResetPassword extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE);
        setContentView(R.layout.activity_passreset);
        getWindow().getDecorView().setFilterTouchesWhenObscured(true);
    }

    public void resetPassword(View view) {
        EditText oldPass = findViewById(R.id.oldlogin_password_editText);
        EditText newPass = findViewById(R.id.newlogin_password_editText);
        EditText newPassConfirm = findViewById(R.id.new1login_password_editText);
        final String oldPassword = oldPass.getText().toString().trim();
        final String newPassword = newPass.getText().toString().trim();
        final String newpasswordConfirm = newPassConfirm.getText().toString().trim();

        if (!newPassword.equals(newpasswordConfirm)) {
            Toast.makeText(getApplicationContext(), "Something Entered Password is Different", Toast.LENGTH_SHORT).show();
        }

        else{
        SharedPreferences sharedPreferences = getSharedPreferences("apiurl", Context.MODE_PRIVATE);
        final String url = sharedPreferences.getString("apiurl", null);
        String endpoint = "/api/user/change-password";
        String finalurl = url + endpoint;

        final RequestQueue requestQueue = Volley.newRequestQueue(getApplicationContext());
        JSONObject requestData = new JSONObject();
        JSONObject requestDataEncrypted = new JSONObject();
        try {
            //input your API parameters
            requestData.put("password", oldPassword);
            requestData.put("new_password", newPassword);

            // Encrypt data before sending
            requestDataEncrypted.put("enc_data", EncryptDecrypt.encrypt(requestData.toString()));
        } catch (JSONException e) {
            e.printStackTrace();
        }
        // Enter the correct url for your api service site
        final JsonObjectRequest jsonObjectRequest = new JsonObjectRequest(Request.Method.POST, finalurl, requestDataEncrypted,
                new Response.Listener<JSONObject>() {
                    @Override
                    public void onResponse(JSONObject response) {

                        try {
                            JSONObject result = new JSONObject(response.getString("enc_data"));
                            if (result.getJSONObject("status").getInt("code") != 200) {
                                Toast.makeText(getApplicationContext(), "Password change rejected", Toast.LENGTH_SHORT).show();
                                return;
                            }
                            getSharedPreferences("jwt", Context.MODE_PRIVATE).edit().clear().apply();
                            SessionManager.clear();
                            Toast.makeText(getApplicationContext(), "Password changed successfully", Toast.LENGTH_SHORT).show();
                            startActivity(new Intent(ResetPassword.this, BankLogin.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK));
                            finish();
                        } catch (JSONException e) {
                            Toast.makeText(getApplicationContext(), "Invalid server response", Toast.LENGTH_SHORT).show();
                        }


                    }
                }, new Response.ErrorListener() {
            @Override
            public void onErrorResponse(VolleyError error) {
                Toast.makeText(getApplicationContext(), "Something went wrong", Toast.LENGTH_SHORT).show();
            }
        }){
            @Override
            public Map getHeaders() throws AuthFailureError {
                SharedPreferences sharedPreferences = getSharedPreferences("jwt", Context.MODE_PRIVATE);
                final String retrivedToken  = SessionManager.getToken();
                HashMap headers=new HashMap();
                headers.put("Authorization","Bearer " + retrivedToken);
                return headers;
            }};

        jsonObjectRequest.setShouldCache(false);
        requestQueue.add(jsonObjectRequest);

    }
    }
}