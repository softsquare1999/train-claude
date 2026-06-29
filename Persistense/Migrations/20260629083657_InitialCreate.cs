using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Persistense.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateSequence(
                name: "attachment_id_seq");

            migrationBuilder.CreateSequence(
                name: "demo_tmp_id_seq");

            migrationBuilder.CreateTable(
                name: "demo_tmp",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false, defaultValueSql: "nextval('demo_tmp_id_seq')"),
                    request_no = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    title_th = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    title_en = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: true),
                    service_type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    request_date = table.Column<DateOnly>(type: "date", nullable: true),
                    ref_request_no = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    request_status = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    detail = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    ref_no = table.Column<decimal>(type: "numeric(18,2)", nullable: true),
                    is_active = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    uuid = table.Column<Guid>(type: "uuid", nullable: false, defaultValueSql: "gen_random_uuid()"),
                    created_by = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: true),
                    created_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    created_program = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    updated_by = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: true),
                    updated_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    updated_program = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_demo_tmp", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "su_attachment",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false, defaultValueSql: "nextval('attachment_id_seq')"),
                    owner_type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    owner_id = table.Column<long>(type: "bigint", nullable: false),
                    original_file_name = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: false),
                    content_type = table.Column<string>(type: "character varying(150)", maxLength: 150, nullable: false),
                    file_size = table.Column<long>(type: "bigint", nullable: false),
                    content = table.Column<byte[]>(type: "bytea", nullable: false),
                    category = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    seq = table.Column<short>(type: "smallint", nullable: true),
                    active_flag = table.Column<string>(type: "character varying(1)", maxLength: 1, nullable: false),
                    created_by = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: true),
                    created_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    created_program = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    updated_by = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: true),
                    updated_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    updated_program = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_su_attachment", x => x.id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_demo_tmp_request_no",
                table: "demo_tmp",
                column: "request_no",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_demo_tmp_uuid",
                table: "demo_tmp",
                column: "uuid",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_su_attachment_owner_type_owner_id",
                table: "su_attachment",
                columns: new[] { "owner_type", "owner_id" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "demo_tmp");

            migrationBuilder.DropTable(
                name: "su_attachment");

            migrationBuilder.DropSequence(
                name: "attachment_id_seq");

            migrationBuilder.DropSequence(
                name: "demo_tmp_id_seq");
        }
    }
}
