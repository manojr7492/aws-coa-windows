# OssieImportReport

The committed Ossie definitions, retained foreign extensions, conversions and accepted losses.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**imported** | **float** | The number of objects durably imported. | 
**refused** | **List[object]** | Objects refused; empty on successful all-or-nothing imports. | 
**carried** | [**List[InterchangeCarriedItem]**](InterchangeCarriedItem.md) | Foreign extension vendors retained by the Ossie import. | 
**conversions** | [**List[InterchangeReportItem]**](InterchangeReportItem.md) | Items represented differently by this format. | 
**losses** | [**List[InterchangeReportItem]**](InterchangeReportItem.md) | Items omitted or refused, retaining existing reasons and paths. | 

## Example

```python
from coa_control_plane_server.models.ossie_import_report import OssieImportReport

# TODO update the JSON string below
json = "{}"
# create an instance of OssieImportReport from a JSON string
ossie_import_report_instance = OssieImportReport.from_json(json)
# print the JSON string representation of the object
print(OssieImportReport.to_json())

# convert the object into a dict
ossie_import_report_dict = ossie_import_report_instance.to_dict()
# create an instance of OssieImportReport from a dict
ossie_import_report_from_dict = OssieImportReport.from_dict(ossie_import_report_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


