var RptPhieuxuatkho = {
    run: function () {

        var now = (new Date()).toISOString().substring(0, 10);

        NUT.w2popup.open({
            title: '📃 <i>Phiếu yêu cầu xuất kho</i>',
            modal: true,
            width: 360,
            height: 260,

            body: `
                <div style="padding:10px">
                    <table style="margin:auto;width:100%">
                        
                        <tr>
                            <td style="padding:6px 4px">Người lập phiếu*</td>
                            <td style="padding:6px 4px">
                                <input type="text"
                                       id="txtNguoiLap"
                                       style="width:100%" />
                            </td>
                        </tr>

                        <tr>
                            <td style="padding:6px 4px">Bồn trộn*</td>
                            <td style="padding:6px 4px">
                                <select id="selBon" style="width:100%">
                                    <option value="ECO">ECO</option>
                                    <option value="FOAM">FOAM</option>
                                </select>
                            </td>
                        </tr>

                        <tr>
                            <td style="padding:6px 4px">Ngày*</td>
                            <td style="padding:6px 4px">
                                <input type="date"
                                       id="txtNgay"
                                       value="${now}"
                                       style="width:100%" />
                            </td>
                        </tr>

                    </table>
                </div>
            `,

            actions: {

                "Đóng": function () {
                    NUT.w2popup.close();
                },

                "Tạo phiếu": function () {

                    var txtNguoiLap = document.getElementById("txtNguoiLap");
                    var selBon      = document.getElementById("selBon");
                    var txtNgay     = document.getElementById("txtNgay");

                    if (!txtNguoiLap.value.trim()) {
                        NUT.notify("⚠️ Vui lòng nhập người lập phiếu", "yellow");
                        return;
                    }

                    if (!txtNgay.value) {
                        NUT.notify("⚠️ Vui lòng chọn ngày", "yellow");
                        return;
                    }

                    var nguoiLap = txtNguoiLap.value.trim();
                    var bon      = selBon.value;
                    var ngay     = txtNgay.value;

                    // ===== SỬA TÊN FILE =====
                    const file = "RptPhieuxuatkho.html";

                    var url =
                        "site/" +
                        n$.user.siteid +
                        "/" +
                        n$.app.appid +
                        "/" +
                        file;

                    var win = window.open(url, "_blank");

                    // popup bị chặn
                    if (!win) {
                        NUT.notify("❌ Trình duyệt đang chặn popup", "red");
                        return;
                    }

                    win.onload = function () {

                        var d = new Date(ngay);

                        var dateStr =
                            "Ngày " + d.getDate() +
                            " tháng " + (d.getMonth() + 1) +
                            " năm " + d.getFullYear();

                        // ===== GÁN DỮ LIỆU =====

                        var hdBP = win.document.getElementById("hdBP");
                        if (hdBP)
                            hdBP.textContent = "BP: TRỘN_" + bon;

                        var hdNgay = win.document.getElementById("hdNgay");
                        if (hdNgay)
                            hdNgay.textContent = dateStr;

                        var hdNguoiLap = win.document.getElementById("hdNguoiLap");
                        if (hdNguoiLap)
                            hdNguoiLap.textContent = nguoiLap;

                        var hdNguoiLapSign = win.document.getElementById("hdNguoiLapSign");
                        if (hdNguoiLapSign)
                            hdNguoiLapSign.textContent = nguoiLap;
                    };

                    NUT.w2popup.close();
                }
            }
        });
    }
};